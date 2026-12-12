# 연습 문제 확장분(700) 미리보기 (700문항)

> 자동 생성 문서입니다(`build_practice_700.py`). 직접 수정하지 마세요.

> 모든 문항은 공식 스터디 가이드의 과제를 바탕으로 자체 제작한 예상문제입니다. 실제 시험에 나온 문항을 옮기거나 NVIDIA가 제공한 문항이 아닙니다.

## D1 (190문항)

### Q-D1-082 · 1.1 · Beginner · 기억 · doc-verified

A viewer window shows a robot cell built from several USD files. What exactly is the viewer displaying?

> 뷰어 창에 여러 USD 파일로 만든 로봇 셀이 보입니다. 뷰어가 보여 주는 것은 정확히 무엇입니까?

- **A.** Each layer in its own pane / 레이어마다 따로 나뉜 창
  - [오답 · 함정: 레이어별 표시] 뷰어는 레이어를 따로 그리지 않습니다. 합성된 하나의 장면을 그립니다.
- **B.** Only the strongest layer / 가장 강한 레이어 하나만
  - [오답 · 함정: 강한 레이어만 보임] 가장 강한 레이어도 재료 중 하나일 뿐입니다. 화면에는 모든 레이어를 합친 결과가 보입니다.
- **C.** The composed stage / 합성된 스테이지 ✅
  - [정답] 뷰어는 여러 레이어를 합친 결과인 스테이지를 보여 줍니다. 레이어는 그 재료입니다.
- **D.** The last file that was saved / 마지막으로 저장한 파일
  - [오답 · 함정: 저장 순서] 저장 시각은 화면 내용과 관계없습니다. 연결된 모든 레이어가 규칙대로 합쳐집니다.

<details><summary>종합 해설</summary>

정답: C. 뷰어에 보이는 것은 항상 합성된 스테이지입니다.  
  
왜 그런가요?  
레이어는 장면 내용을 적은 문서이고, 스테이지는 그 레이어들을 규칙에 따라 합친 최종 장면입니다. 뷰어와 시뮬레이터는 스테이지를 보여 줍니다.  
  
기억 팁: 화면 = 스테이지, 파일 = 레이어.  
  
다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 2단계 '스테이지: 레이어를 합친 최종 장면'

</details>

### Q-D1-083 · 1.1 · Beginner · 기억 · doc-verified

In the path /Factory/Line_2/Robot_7/Tool, which part names the prim that the path points to?

> 경로 /Factory/Line_2/Robot_7/Tool에서 이 경로가 가리키는 프림의 이름은 어느 부분입니까?

- **A.** Tool, the last element / 마지막 요소인 Tool ✅
  - [정답] 경로는 폴더 경로처럼 읽고, 마지막 이름이 그 프림의 이름입니다. 앞부분은 부모들입니다.
- **B.** Factory, the first element / 첫 요소인 Factory
  - [오답 · 함정: 첫 이름 = 대상] Factory는 가장 위 조상 프림입니다. 경로가 가리키는 대상은 마지막 요소입니다.
- **C.** Line_2, the second element / 두 번째 요소인 Line_2
  - [오답 · 함정: 중간 이름 = 대상] Line_2는 중간 부모입니다. 경로 끝까지 내려간 Tool이 대상입니다.
- **D.** The whole path is a file name / 경로 전체가 파일 이름
  - [오답 · 함정: 경로 = 파일] 프림 경로는 장면 안의 주소입니다. 디스크의 파일 이름이 아닙니다.

<details><summary>종합 해설</summary>

정답: A. 경로의 마지막 이름이 그 프림의 이름입니다.  
  
왜 그런가요?  
프림은 부모·자식 관계로 쌓이고 경로로 찾습니다. /Factory/Line_2/Robot_7/Tool은 'Factory 안의 Line_2 안의 Robot_7 안의 Tool'이라는 뜻입니다.  
  
기억 팁: 경로는 폴더처럼, 끝 이름이 주인공.  
  
다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 3단계 '프림: 장면 속 물체와 그 주소'

</details>

### Q-D1-084 · 1.1 · Beginner · 이해 · doc-verified

A conveyor prim has a speed value and also points at the motor prim that drives it. How are these two pieces of data stored?

> 컨베이어 프림에 속도 값이 있고, 자신을 움직이는 모터 프림도 가리킵니다. 이 두 데이터는 어떻게 저장됩니까?

- **A.** Both as layer names in the root layer / 둘 다 루트 레이어에 적힌 레이어 이름
  - [오답 · 함정: 데이터 = 레이어] 레이어는 문서 단위입니다. 프림 하나의 데이터는 그 프림의 프로퍼티에 들어갑니다.
- **B.** Both as child prims under the conveyor / 둘 다 컨베이어 아래 자식 프림
  - [오답 · 함정: 데이터 = 자식 프림] 자식 프림은 장면 속 물체입니다. 속도 같은 값이나 연결은 프로퍼티로 담습니다.
- **C.** Speed as an attribute, the motor link as a relationship / 속도는 어트리뷰트, 모터는 릴레이션십 ✅
  - [정답] 값은 어트리뷰트에, 다른 대상을 가리키는 연결은 릴레이션십에 담깁니다. 둘 다 프로퍼티입니다.
- **D.** Speed as a relationship, the motor as an attribute / 속도는 릴레이션십, 모터는 어트리뷰트
  - [오답 · 함정: 역할 뒤바뀜] 거꾸로입니다. 값은 어트리뷰트, 가리키기는 릴레이션십입니다.

<details><summary>종합 해설</summary>

정답: C. 값은 어트리뷰트, 가리키는 연결은 릴레이션십입니다.  
  
왜 그런가요?  
프림의 데이터는 프로퍼티에 담기고, 프로퍼티는 어트리뷰트(값)와 릴레이션십(대상 가리키기) 두 종류뿐입니다.  
  
기억 팁: 값 = 어트리뷰트, 화살표 = 릴레이션십.  
  
다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 4단계 '프로퍼티: 물체가 가진 실제 데이터'

</details>

### Q-D1-085 · 1.1 · Beginner · 이해 · doc-verified

You double-click cell.usda to open it. cell.usda pulls in layout.usda and robots.usda as sublayers. What is cell.usda's role on the resulting stage?

> cell.usda를 더블 클릭해 엽니다. cell.usda는 layout.usda와 robots.usda를 서브레이어로 가져옵니다. 만들어진 스테이지에서 cell.usda의 역할은 무엇입니까?

- **A.** It has no role once the others load / 다른 파일이 로드되면 역할이 없다
  - [오답 · 함정: 시작 파일은 사라짐] 루트 레이어는 끝까지 스테이지의 일부로 남아 오피니언을 냅니다.
- **B.** It is the session layer of the stage / 스테이지의 세션 레이어
  - [오답 · 함정: 열린 파일 = 세션] 세션 레이어는 스테이지가 따로 만드는 임시 레이어입니다. 직접 연 파일이 아닙니다.
- **C.** It is a sublayer of layout.usda / layout.usda의 서브레이어
  - [오답 · 함정: 관계 거꾸로] cell.usda가 layout.usda를 가져오는 쪽입니다. 반대가 아닙니다.
- **D.** It is the root layer of the stage / 스테이지가 시작되는 루트 레이어 ✅
  - [정답] 처음 연 파일이 루트 레이어입니다. 스테이지는 여기서 시작해 연결된 레이어를 합칩니다.

<details><summary>종합 해설</summary>

정답: D. 처음 연 파일이 루트 레이어입니다.  
  
왜 그런가요?  
스테이지를 열 때 시작점이 된 파일을 루트 레이어라고 합니다. 루트 레이어가 서브레이어나 레퍼런스로 연결한 레이어까지 모두 합쳐 하나의 스테이지가 됩니다.  
  
기억 팁: 내가 연 파일 = 루트.  
  
다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 2단계 '스테이지: 레이어를 합친 최종 장면'

</details>

### Q-D1-086 · 1.1 · Beginner · 기억 · doc-verified

Which layer does a stage create by itself when it opens, sits above the root layer, and is not written to disk by default?

> 스테이지가 열릴 때 스스로 만들고, 루트 레이어보다 위에 있으며, 기본적으로 디스크에 저장되지 않는 레이어는 무엇입니까?

- **A.** The session layer / 세션 레이어 ✅
  - [정답] 세션 레이어는 스테이지와 함께 생기는 임시 레이어이고 루트보다 강하며 기본적으로 저장되지 않습니다.
- **B.** The weakest sublayer / 가장 약한 서브레이어
  - [오답 · 함정: 약한 레이어] 서브레이어는 루트가 연결한 파일입니다. 루트보다 위에 있지 않고 스테이지가 만들지도 않습니다.
- **C.** A payload layer / 페이로드 레이어
  - [오답 · 함정: 페이로드와 혼동] 페이로드는 다른 파일을 나중에 불러오는 아크입니다. 스테이지가 만드는 임시 레이어가 아닙니다.
- **D.** The anonymous root copy / 익명 루트 복사본
  - [오답 · 함정: 복사본] 스테이지는 루트 레이어를 복사해 두지 않습니다. 따로 만드는 것은 세션 레이어입니다.

<details><summary>종합 해설</summary>

정답: A. 스테이지가 만드는 임시·최상위 레이어는 세션 레이어입니다.  
  
왜 그런가요?  
세션 레이어는 스테이지를 열면 함께 생기고, 루트보다 강해서 여기에 적은 값이 우선하며, 기본적으로 파일과 함께 저장되지 않습니다.  
  
기억 팁: 세션 = 이번 한 번, 저장 안 함.  
  
다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 5단계 '알아 둘 레이어 두 가지: 루트 레이어와 세션 레이어'

</details>

### Q-D1-087 · 1.1 · Beginner · 이해 · doc-verified

A single file, warehouse.usda, defines 2,400 shelf prims. A colleague asks how many layers that is. What is the answer?

> warehouse.usda 파일 하나에 선반 프림 2,400개가 정의되어 있습니다. 동료가 레이어가 몇 개냐고 묻습니다. 답은 무엇입니까?

- **A.** Two: one for shelves, one for paths / 선반용 하나, 경로용 하나로 2개
  - [오답 · 함정: 내용별 분리] 레이어는 내용 종류로 나뉘지 않습니다. 이 파일은 레이어 하나입니다.
- **B.** 2,400 layers, one per prim / 프림마다 하나씩 2,400개
  - [오답 · 함정: 프림 수 = 레이어 수] 프림 수와 레이어 수는 관계없습니다. 파일 하나가 레이어 하나입니다.
- **C.** Zero until the file is opened / 파일을 열기 전에는 0개
  - [오답 · 함정: 열어야 레이어] 레이어는 디스크의 문서 자체입니다. 열지 않아도 레이어입니다.
- **D.** One layer holding many prims / 프림을 많이 담은 레이어 하나 ✅
  - [정답] 보통 파일 하나가 레이어 하나입니다. 레이어 하나에 프림이 아주 많이 들어 있을 수 있습니다.

<details><summary>종합 해설</summary>

정답: D. 파일 하나 = 레이어 하나, 그 안에 프림 수천 개도 가능합니다.  
  
왜 그런가요?  
레이어는 장면 내용을 적은 문서입니다. 한 레이어에 물체 수백, 수천 개가 들어 있을 수 있으므로 파일 수와 프림 수는 따로 셉니다.  
  
기억 팁: 파일 수 ≠ 물체 수.  
  
다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 6단계 '시험 포인트: 파일 수와 물체 수는 다르다'

</details>

### Q-D1-088 · 1.1 · Intermediate · 적용 · doc-verified

Your team splits a robot cell into geometry.usda (shapes), placement.usda (positions) and paint.usda (colors). On the stage, how many prims represent the welding robot?

> 팀이 로봇 셀을 geometry.usda(형상), placement.usda(위치), paint.usda(색)로 나눴습니다. 스테이지에서 용접 로봇을 나타내는 프림은 몇 개입니까?

- **A.** Three prims, one per file / 파일마다 하나씩 프림 세 개
  - [오답 · 함정: 파일마다 프림] 같은 경로는 같은 프림입니다. 레이어 수만큼 프림이 생기지 않습니다.
- **B.** One prim combining all three files' data / 세 파일의 데이터를 합친 프림 하나 ✅
  - [정답] 같은 경로에 여러 레이어가 오피니언을 내도 스테이지에서는 프림 하나로 합쳐집니다.
- **C.** One prim, taken from the strongest file only / 가장 강한 파일에서만 가져온 프림 하나
  - [오답 · 함정: 강한 쪽만 남음] 프림은 하나지만 데이터는 세 파일이 나눠 정합니다. 강도는 같은 값이 충돌할 때만 따집니다.
- **D.** None until the files are merged / 파일을 하나로 합치기 전에는 없음
  - [오답 · 함정: 병합 필요] 파일을 합칠 필요가 없습니다. 스테이지가 열릴 때 컴포지션으로 합쳐집니다.

<details><summary>종합 해설</summary>

정답: B. 같은 경로는 하나의 프림이고, 여러 레이어가 그 데이터를 나눠 정합니다.  
  
왜 그런가요?  
한 프림의 최종 모습은 여러 레이어가 나눠서 정할 수 있습니다. 모양, 위치, 색이 서로 다른 레이어에서 오더라도 스테이지에서는 그 데이터를 모두 가진 프림 하나입니다.  
  
기억 팁: 여러 필름, 하나의 그림.  
  
다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 6단계 '시험 포인트: 파일 수와 물체 수는 다르다'

</details>

### Q-D1-089 · 1.1 · Intermediate · 적용 · doc-verified

An inspector wants to temporarily recolor a robot red during a design review without touching any file on disk. Where should the edit go?

> 검사 담당자가 디자인 리뷰 중에 디스크 파일은 건드리지 않고 로봇을 잠시 빨갛게 바꿔 보고 싶어 합니다. 편집은 어디에 들어가야 합니까?

- **A.** Into the robot's asset file / 로봇 에셋 파일에
  - [오답 · 함정: 에셋 수정] 에셋 파일을 바꾸면 그 로봇을 쓰는 모든 장면이 영향을 받고 디스크도 바뀝니다.
- **B.** Into the session layer / 세션 레이어에 ✅
  - [정답] 세션 레이어는 루트보다 강해 바로 보이고, 기본적으로 저장되지 않아 디스크 파일이 바뀌지 않습니다.
- **C.** Into the weakest sublayer / 가장 약한 서브레이어에
  - [오답 · 함정: 약한 레이어] 약한 레이어에 적으면 다른 색에 가려질 수 있고, 저장하면 파일도 바뀝니다.
- **D.** Into a new file saved beside the shot / 샷 옆에 새로 저장한 파일에
  - [오답 · 함정: 새 파일] 새 파일을 저장하면 디스크에 흔적이 남습니다. 잠깐 보기에는 맞지 않습니다.

<details><summary>종합 해설</summary>

정답: B. 잠깐 보기 위한 변경은 세션 레이어에 둡니다.  
  
왜 그런가요?  
세션 레이어는 스테이지를 열 때 함께 생기는 임시 레이어로, 루트 레이어보다 강하고 기본적으로 저장되지 않습니다. 리뷰 중 임시 변경에 알맞습니다.  
  
기억 팁: 임시 변경 = 세션 레이어.  
  
다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 5단계 '알아 둘 레이어 두 가지: 루트 레이어와 세션 레이어'

</details>

### Q-D1-090 · 1.1 · Intermediate · 분석 · doc-verified

/Cell/Fixture.height reads 0.9 on the stage, but the layer you edited says 0.7. Which step tells you where 0.9 comes from without losing information?

> 스테이지에서 /Cell/Fixture.height가 0.9로 보이는데, 내가 고친 레이어에는 0.7이 적혀 있습니다. 정보를 잃지 않고 0.9의 출처를 알아내는 방법은 무엇입니까?

- **A.** Save your layer again and reopen / 내 레이어를 다시 저장하고 스테이지를 다시 열기
  - [오답 · 함정: 저장으로 해결] 다시 저장해도 더 강한 오피니언은 그대로입니다. 출처를 알려 주지 않습니다.
- **B.** Flatten the stage and search the result / 스테이지를 평탄화한 뒤 그 결과 파일을 검색
  - [오답 · 함정: 평탄화로 추적] 평탄화하면 레이어가 하나로 합쳐져 어느 레이어가 0.9를 냈는지 사라집니다.
- **C.** Read the attribute's property stack / 어트리뷰트의 property stack 확인 ✅
  - [정답] property stack은 그 어트리뷰트에 오피니언을 준 레이어를 강한 순서로 보여 주어 0.9를 낸 곳을 찾게 해 줍니다.
- **D.** Delete the prim and recreate it / 프림을 지우고 처음부터 다시 만들기
  - [오답 · 함정: 다시 만들기] 출처를 확인하지 않고 지우면 다른 팀의 오피니언까지 망가질 수 있습니다.

<details><summary>종합 해설</summary>

정답: C. 출처는 property stack으로 찾고, 평탄화는 출처를 지웁니다.  
  
왜 그런가요?  
어떤 값이 어느 레이어에서 왔는지는 그 어트리뷰트의 property stack에서 강한 순서대로 확인합니다. 평탄화하면 출처 정보가 사라지므로 진단에 쓸 수 없습니다.  
  
기억 팁: 누가 이겼나 = property stack.  
  
다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 7단계 '값의 출처를 확인하는 도구'

</details>

### Q-D1-091 · 1.1 · Beginner · 이해 · doc-verified

A teammate says, 'An opinion is the final value you see on the stage.' What is wrong with this statement?

> 동료가 '오피니언은 스테이지에서 보이는 최종 값이다'라고 말합니다. 이 말의 무엇이 틀렸습니까?

- **A.** Opinions are comments that most tools ignore / 오피니언은 대부분의 도구가 무시하는 주석이다
  - [오답 · 함정: 주석으로 착각] 오피니언은 장면 데이터 그 자체입니다. 주석이 아닙니다.
- **B.** Nothing; an opinion and the final value are the same / 틀린 것 없다. 오피니언과 최종 값은 같은 말이다
  - [오답 · 함정: 오피니언 = 결과] 최종 값은 여러 오피니언을 합친 결과입니다. 둘은 같은 말이 아닙니다.
- **C.** Opinions exist only inside the session layer / 오피니언은 세션 레이어 안에만 존재한다
  - [오답 · 함정: 세션 전용] 어느 레이어에 적힌 값이든 오피니언입니다. 세션 레이어만의 것이 아닙니다.
- **D.** It is one authored value; the stage picks among them / 적힌 값 하나이고, 스테이지가 그중에서 고른다 ✅
  - [정답] 레이어에 적힌 값 하나하나가 오피니언입니다. 여러 오피니언 중 가장 강한 것이 최종 값이 됩니다.

<details><summary>종합 해설</summary>

정답: D. 오피니언은 레이어에 적힌 값 하나이고, 최종 값은 그중 가장 강한 것입니다.  
  
왜 그런가요?  
같은 프로퍼티에 여러 레이어가 각자 오피니언을 낼 수 있습니다. 스테이지는 강도 규칙으로 하나를 골라 최종 값으로 보여 줍니다.  
  
기억 팁: 적힌 값 = 오피니언, 고른 값 = 결과.  
  
다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 1단계 '레이어: 내용을 적어 두는 문서'

</details>

### Q-D1-092 · 1.1 · Intermediate · 적용 · doc-verified

A script builds /Line, /Line/Robot and /Line/Robot/Gripper in an in-memory stage and lists every prim right away. Nothing has been saved. What does the list contain?

> 스크립트가 메모리 스테이지에 /Line, /Line/Robot, /Line/Robot/Gripper를 만들고 바로 모든 프림을 나열합니다. 아무것도 저장하지 않았습니다. 목록에는 무엇이 있습니까?

- **A.** All three prims, parent before child / 부모 먼저 순서로 세 프림 모두 ✅
  - [정답] 순회는 메모리 스테이지에서도 만든 즉시 동작하고, 부모를 자식보다 먼저 방문합니다.
- **B.** Nothing until the stage is saved / 저장하기 전에는 아무것도 없음
  - [오답 · 함정: 저장 필요] 메모리 스테이지의 프림도 만든 즉시 스테이지에 있습니다.
- **C.** Only /Line/Robot/Gripper, the deepest prim / 가장 깊은 /Line/Robot/Gripper만
  - [오답 · 함정: 끝 프림만] 순회는 끝 프림만이 아니라 /Line, /Line/Robot 같은 중간 프림도 모두 방문합니다.
- **D.** The three prims, child before parent / 자식 먼저 순서로 세 프림
  - [오답 · 함정: 순서 거꾸로] 기본 순회는 깊이 우선이며 부모를 자식보다 먼저 방문합니다. 자식이 먼저 나오지 않습니다.

<details><summary>종합 해설</summary>

정답: A. 메모리 스테이지에서도 세 프림이 부모 → 자식 순서로 나옵니다.  
  
왜 그런가요?  
stage.Traverse()는 정의된 활성 프림을 깊이 우선으로, 부모를 자식보다 먼저 방문합니다. 저장 여부와 관계없이 만든 즉시 보입니다.  
  
기억 팁: 만들면 바로 보인다, 부모가 먼저.  
  
다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 3단계 '프림: 장면 속 물체와 그 주소'

</details>

### Q-D1-093 · 1.1 · Intermediate · 분석 · doc-verified

A manager counts 15 USD files in a project folder and plans 15 review slots, one per robot. Why might this plan be wrong?

> 관리자가 프로젝트 폴더의 USD 파일 15개를 세고, 로봇마다 하나씩 리뷰 시간 15개를 잡으려 합니다. 이 계획이 틀릴 수 있는 이유는 무엇입니까?

- **A.** File count says nothing about how many robots exist / 파일 수로는 로봇 수를 알 수 없다 ✅
  - [정답] 한 로봇의 데이터가 여러 파일에 나뉘거나, 한 파일에 로봇 여러 대가 있을 수 있습니다.
- **B.** USD always stores exactly one robot per file / USD는 항상 파일 하나에 로봇 하나를 저장한다
  - [오답 · 함정: 파일 = 물체] 그런 규칙은 없습니다. 파일과 물체는 따로 셉니다.
- **C.** Only the root layer can contain robots / 로봇은 루트 레이어에만 들어갈 수 있다
  - [오답 · 함정: 루트 전용] 루트든 서브레이어든 어느 레이어에서나 프림을 정의할 수 있습니다. 루트만의 기능이 아닙니다.
- **D.** Files must be flattened before robots can be counted / 로봇을 세려면 먼저 파일을 평탄화해야 한다
  - [오답 · 함정: 평탄화 필요] 합성된 스테이지를 순회하면 평탄화 없이 프림을 셀 수 있습니다.

<details><summary>종합 해설</summary>

정답: A. 파일 수와 물체 수는 서로 관계없습니다.  
  
왜 그런가요?  
한 프림의 최종 모습은 여러 레이어가 나눠 정할 수 있고, 반대로 파일 하나에 물체 수백 개가 들어 있을 수도 있습니다. 로봇 수는 합성된 스테이지에서 셉니다.  
  
기억 팁: 파일 수 ≠ 물체 수.  
  
다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 6단계 '시험 포인트: 파일 수와 물체 수는 다르다'

</details>

### Q-D1-094 · 1.1 · Advanced · 분석 · doc-verified

A tool reports that /Cell/Robot has opinions in five layers, yet the stage shows only one /Cell/Robot. A junior asks if four copies were lost. What is the best explanation?

> 도구가 /Cell/Robot에 다섯 레이어의 오피니언이 있다고 보고하는데, 스테이지에는 /Cell/Robot이 하나만 보입니다. 신입이 네 개의 사본이 사라졌냐고 묻습니다. 가장 좋은 설명은 무엇입니까?

- **A.** Four layers failed to load and were skipped / 네 레이어가 로드에 실패해 건너뛰었다
  - [오답 · 함정: 로드 실패] 로드에 실패했다면 오피니언 목록에 나오지 않습니다. 다섯 모두 기여하고 있습니다.
- **B.** Five layers contribute to one composed prim / 다섯 레이어가 합성된 프림 하나에 기여한다 ✅
  - [정답] 같은 경로에 대한 오피니언은 모두 한 프림으로 합쳐집니다. 사라진 사본은 없습니다.
- **C.** The stage keeps only the strongest layer's prim / 스테이지는 가장 강한 레이어의 프림만 남긴다
  - [오답 · 함정: 강한 것만 남김] 강도는 같은 값이 충돌할 때 쓰입니다. 다른 레이어의 데이터도 함께 합쳐집니다.
- **D.** Four prims are hidden under the session layer / 네 프림이 세션 레이어 아래 숨겨졌다
  - [오답 · 함정: 숨겨진 사본] 세션 레이어는 프림을 숨겨 두는 곳이 아닙니다. 경로 하나에는 프림 하나뿐입니다.

<details><summary>종합 해설</summary>

정답: B. 여러 레이어가 한 프림에 기여할 뿐, 프림은 하나입니다.  
  
왜 그런가요?  
레이어는 재료이고, 스테이지는 같은 경로에 대한 모든 오피니언을 합쳐 프림 하나를 만듭니다. 값이 충돌할 때만 강도 순서로 하나를 고릅니다.  
  
기억 팁: 경로 하나 = 프림 하나, 재료는 여럿.  
  
다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 2단계 '스테이지: 레이어를 합친 최종 장면'

</details>

### Q-D1-095 · 1.1 · Advanced · 분석 · 심화 · code-verified

What does this code print?

> 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd
stage = Usd.Stage.CreateInMemory()
for p in ["/Cell", "/Cell/Robot", "/Cell/Robot/Arm", "/Cell/Robot/Arm/Tip", "/Cell/Robot/Base"]:
    stage.DefinePrim(p)
robot = stage.GetPrimAtPath("/Cell/Robot")
print(robot.GetName(), [c.GetName() for c in robot.GetChildren()])
```

- **A.** Cell ['Arm', 'Base']
  - [오답 · 함정: 첫 이름] GetName()은 경로의 마지막 요소를 돌려줍니다. Cell은 부모입니다.
- **B.** Robot ['Arm', 'Base'] ✅
  - [정답] /Cell/Robot의 이름은 경로의 마지막 요소 Robot이고, 자식은 정의한 순서대로 Arm, Base입니다.
- **C.** Robot ['Base', 'Arm']
  - [오답 · 함정: 알파벳 정렬] 자식 순서는 정의된 순서를 따릅니다. 이 코드는 Arm을 먼저 만들었습니다.
- **D.** /Cell/Robot ['Arm', 'Base', 'Tip']
  - [오답 · 함정: 손자 포함] GetName()은 전체 경로가 아니고, GetChildren()은 바로 아래 자식만 돌려줍니다.

<details><summary>종합 해설</summary>

정답: B. 이름은 경로의 끝 요소, 자식은 바로 아래 프림만입니다.  
  
왜 그런가요?  
프림은 경로로 찾고, 경로의 마지막 이름이 프림 이름입니다. 자식 목록에는 바로 아래 프림만 들어가고, 손자(Tip)는 Arm의 자식입니다.  
  
기억 팁: 이름 = 끝, 자식 = 바로 아래.  
  
다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 3단계 '프림: 장면 속 물체와 그 주소'

</details>

### Q-D1-096 · 1.1 · Beginner · 기억 · doc-verified

Which word does OpenUSD use for the process of combining many layers' opinions into one stage?

> OpenUSD에서 여러 레이어의 오피니언을 합쳐 하나의 스테이지로 만드는 과정을 무엇이라고 부릅니까?

- **A.** Importing each file in turn / 파일을 하나씩 차례로 가져오기
  - [오답 · 함정: 가져오기와 혼동] 가져오기는 데이터를 복사해 넣는 일입니다. 컴포지션은 레이어를 복사하지 않고 겹쳐 합칩니다.
- **B.** Flattening into one file / 파일 하나로 평탄화
  - [오답 · 함정: 평탄화와 혼동] 평탄화는 합성 결과를 파일 하나로 굽는 별도 작업입니다. 스테이지를 여는 과정 자체가 아닙니다.
- **C.** Rendering the scene image / 장면 이미지 렌더링
  - [오답 · 함정: 렌더링과 혼동] 렌더링은 장면을 그림으로 그리는 일입니다. 레이어를 합치는 과정과 다릅니다.
- **D.** Composition / 컴포지션(합성) ✅
  - [정답] 여러 레이어의 오피니언을 규칙에 따라 합치는 과정을 컴포지션이라고 합니다.

<details><summary>종합 해설</summary>

정답: D. 레이어를 합치는 과정이 컴포지션입니다.  
  
왜 그런가요?  
스테이지는 여러 레이어의 오피니언을 정해진 규칙에 따라 합친 결과이고, 이 합치는 과정을 컴포지션(Composition, 합성)이라고 합니다.  
  
기억 팁: 겹쳐 합치기 = 컴포지션.  
  
다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 2단계 '스테이지: 레이어를 합친 최종 장면'

</details>

### Q-D1-097 · 1.1 · Beginner · 이해 · doc-verified

Which item is a prim rather than a property?

> 다음 중 프로퍼티가 아니라 프림인 것은 무엇입니까?

- **A.** A camera in the robot cell / 로봇 셀의 카메라 ✅
  - [정답] 카메라는 장면 속 물체이므로 프림입니다. 크기나 연결 대상 같은 데이터가 프로퍼티입니다.
- **B.** The mass value of a gripper / 그리퍼의 질량 값
  - [오답 · 함정: 값 = 프림] 질량 값은 그리퍼 프림의 어트리뷰트, 즉 프로퍼티입니다.
- **C.** The material link of a part / 부품의 재질 연결
  - [오답 · 함정: 연결 = 프림] 재질을 가리키는 연결은 릴레이션십, 즉 프로퍼티입니다.
- **D.** The height value of a table / 작업대의 높이 값
  - [오답 · 함정: 값 = 프림] 높이 값은 작업대 프림이 가진 어트리뷰트입니다. 물체가 아니라 물체의 데이터입니다.

<details><summary>종합 해설</summary>

정답: A. 장면 속 물체는 프림, 그 데이터는 프로퍼티입니다.  
  
왜 그런가요?  
로봇, 컨베이어, 카메라처럼 장면을 이루는 요소 하나하나가 프림입니다. 프림은 그릇이고, 실제 값과 연결은 프로퍼티(어트리뷰트, 릴레이션십)에 담깁니다.  
  
기억 팁: 물체 = 프림, 데이터 = 프로퍼티.  
  
다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 3단계 '프림: 장면 속 물체와 그 주소', 4단계 '프로퍼티: 물체가 가진 실제 데이터'

</details>

### Q-D1-098 · 1.1 · Beginner · 기억 · doc-verified

In the transparent-film analogy for OpenUSD, what does one sheet of film represent?

> OpenUSD를 투명 필름에 빗댄 비유에서 필름 한 장은 무엇을 나타냅니까?

- **A.** The whole stage / 스테이지 전체
  - [오답 · 함정: 한 장 = 결과] 스테이지는 필름을 모두 겹친 결과입니다. 한 장이 아닙니다.
- **B.** A layer / 레이어 ✅
  - [정답] 필름 한 장이 레이어이고, 여러 장을 겹쳐 보이는 완성된 그림이 스테이지입니다.
- **C.** A single property / 프로퍼티 하나
  - [오답 · 함정: 한 장 = 값] 필름 한 장에는 여러 값이 그려집니다. 값 하나가 아닙니다.
- **D.** The viewer window / 뷰어 창
  - [오답 · 함정: 한 장 = 화면] 뷰어는 겹친 결과를 보여 주는 도구입니다. 필름 비유의 한 장이 아닙니다.

<details><summary>종합 해설</summary>

정답: B. 필름 한 장 = 레이어, 겹친 그림 = 스테이지.  
  
왜 그런가요?  
투명 필름 여러 장에 사람마다 다른 내용을 그리고 겹치면 한 장의 완성된 그림이 됩니다. 필름 한 장이 레이어, 겹쳐 보이는 그림이 스테이지입니다.  
  
기억 팁: 필름 = 레이어.  
  
다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 쉬운 비유: 투명 필름 겹치기

</details>

### Q-D1-099 · 1.1 · Beginner · 이해 · doc-verified

Layout and lighting teams each write a different value for the same lamp intensity in their own layers. Is that allowed in OpenUSD?

> 레이아웃 팀과 조명 팀이 각자 레이어에 같은 램프 밝기에 대해 서로 다른 값을 적었습니다. OpenUSD에서 이것이 허용됩니까?

- **A.** Only if both teams save at the same time / 두 팀이 동시에 저장할 때만 된다
  - [오답 · 함정: 저장 시각] 저장 시각은 관계없습니다. 레이어 구조가 강도를 정합니다.
- **B.** No; USD rejects the second layer / 안 된다. USD가 두 번째 레이어를 거부한다
  - [오답 · 함정: 충돌 = 오류] 충돌은 오류가 아닙니다. 강도 규칙으로 하나를 고르는 것이 컴포지션입니다.
- **C.** Yes; the two values are averaged / 된다. 두 값의 평균이 쓰인다
  - [오답 · 함정: 평균] 오피니언은 평균 내지 않습니다. 가장 강한 하나가 이깁니다.
- **D.** Yes; the stronger opinion becomes the value / 된다. 더 강한 오피니언이 최종 값이 된다 ✅
  - [정답] 여러 레이어가 같은 값에 서로 다른 오피니언을 낼 수 있고, 가장 강한 것이 최종 값이 됩니다.

<details><summary>종합 해설</summary>

정답: D. 같은 값에 여러 오피니언이 있어도 되고, 가장 강한 것이 이깁니다.  
  
왜 그런가요?  
레이어에 적힌 값 하나하나가 오피니언입니다. 여러 레이어가 같은 값에 서로 다른 오피니언을 낼 수 있고, 스테이지는 강도 순서로 가장 강한 것을 고릅니다.  
  
기억 팁: 충돌은 정상, 강한 쪽이 이긴다.  
  
다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 1단계 '레이어: 내용을 적어 두는 문서', 핵심 용어

</details>

### Q-D1-100 · 1.1 · Beginner · 적용 · doc-verified

You want to step through every prim on a stage in Python, parents before children. Which call is the usual tool?

> Python에서 스테이지의 모든 프림을 부모 먼저 순서로 차례로 보고 싶습니다. 보통 쓰는 호출은 무엇입니까?

- **A.** stage.GetRootLayer()
  - [오답 · 함정: 루트 레이어와 혼동] 루트 레이어를 돌려줄 뿐, 합성된 프림을 방문하지 않습니다.
- **B.** stage.Flatten()
  - [오답 · 함정: 평탄화와 혼동] Flatten()은 합성 결과를 레이어 하나로 굽습니다. 프림을 차례로 방문하는 도구가 아닙니다.
- **C.** stage.Traverse() ✅
  - [정답] Traverse()는 정의된 활성 프림을 부모에서 자식 순서(깊이 우선)로 방문합니다.
- **D.** stage.GetSessionLayer()
  - [오답 · 함정: 세션 레이어와 혼동] 세션 레이어를 돌려줄 뿐입니다. 프림 목록이 아닙니다.

<details><summary>종합 해설</summary>

정답: C. 모든 프림을 차례로 볼 때는 stage.Traverse()를 씁니다.  
  
왜 그런가요?  
스테이지의 프림을 처음부터 끝까지 보고 싶다면 stage.Traverse()를 씁니다. 부모에서 자식 순서로 정의된 활성 프림을 방문합니다.  
  
기억 팁: 전부 돌아보기 = Traverse.  
  
다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 3단계 '프림: 장면 속 물체와 그 주소'

</details>

### Q-D1-101 · 1.1 · Intermediate · 적용 · doc-verified

A supplier sends robot.usda (shape only). Your layout.usda places that robot, and paint.usda colors it. Which statement about the final robot is correct?

> 공급사가 형상만 담은 robot.usda를 보냈습니다. layout.usda가 그 로봇을 배치하고 paint.usda가 색을 칠합니다. 최종 로봇에 대해 맞는 설명은 무엇입니까?

- **A.** The supplier's file must be edited to add color / 색을 넣으려면 공급사 파일을 고쳐야 한다
  - [오답 · 함정: 원본 수정] 원본을 고치지 않고 다른 레이어에서 덧입히는 것이 레이어 구조의 장점입니다.
- **B.** Only robot.usda counts, since it defined the robot / 로봇을 정의한 robot.usda만 반영된다
  - [오답 · 함정: 정의한 쪽만] 다른 레이어의 오피니언도 함께 합쳐집니다. 정의한 파일만 쓰이지 않습니다.
- **C.** Its look comes from all three layers together / 세 레이어가 함께 최종 모습을 정한다 ✅
  - [정답] 형상, 위치, 색이 서로 다른 레이어에서 와서 스테이지에서 한 로봇으로 합쳐집니다.
- **D.** Each layer produces its own separate robot / 레이어마다 따로 로봇이 하나씩 생긴다
  - [오답 · 함정: 레이어마다 물체] 같은 경로는 같은 프림입니다. 로봇은 하나입니다.

<details><summary>종합 해설</summary>

정답: C. 한 프림의 최종 모습을 여러 레이어가 나눠 정합니다.  
  
왜 그런가요?  
로봇의 모양은 제조사 파일이, 위치는 배치 파일이, 색은 디자인 파일이 정하는 식으로 한 프림을 여러 레이어가 나눠 정할 수 있습니다.  
  
기억 팁: 재료는 여럿, 결과는 하나.  
  
다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 6단계 '시험 포인트: 파일 수와 물체 수는 다르다'

</details>

### Q-D1-102 · 1.1 · Beginner · 이해 · doc-verified

Which pair correctly matches each term with its everyday analogy from the lesson?

> 레슨의 비유와 용어를 바르게 짝지은 것은 무엇입니까?

- **A.** Layer = the finished picture; stage = one film / 레이어 = 완성된 그림, 스테이지 = 필름 한 장
  - [오답 · 함정: 역할 뒤바뀜] 거꾸로입니다. 필름 한 장이 레이어, 완성된 그림이 스테이지입니다.
- **B.** Prim = an object; property = its data / 프림 = 물체, 프로퍼티 = 그 물체의 데이터 ✅
  - [정답] 프림은 장면 속 물체(그릇)이고, 프로퍼티는 그 물체가 가진 크기·위치·연결 같은 데이터입니다.
- **C.** Prim = a file; layer = an object / 프림 = 파일, 레이어 = 물체
  - [오답 · 함정: 파일과 물체 혼동] 거꾸로입니다. 레이어가 문서(파일)이고, 프림이 장면 속 물체입니다.
- **D.** Property = a folder; prim = a value / 프로퍼티 = 폴더, 프림 = 값
  - [오답 · 함정: 폴더와 값 혼동] 폴더처럼 쌓이는 것은 프림이고, 값은 프로퍼티에 담깁니다.

<details><summary>종합 해설</summary>

정답: B. 프림은 물체, 프로퍼티는 그 데이터입니다.  
  
왜 그런가요?  
레이어는 문서(필름 한 장), 스테이지는 합친 장면(완성된 그림), 프림은 장면 속 물체, 프로퍼티는 물체가 가진 데이터입니다.  
  
기억 팁: 필름·그림·물체·데이터.  
  
다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 핵심 먼저: 3줄 요약

</details>

### Q-D1-103 · 1.1 · Intermediate · 분석 · doc-verified

A reviewer hid a robot in usdview, then closed the app without saving the session. The next morning the robot is visible again. Why?

> 리뷰어가 usdview에서 로봇을 숨긴 뒤 세션을 저장하지 않고 앱을 닫았습니다. 다음 날 아침 로봇이 다시 보입니다. 왜 그렇습니까?

- **A.** The root layer is weaker than any app setting / 루트 레이어는 어떤 앱 설정보다 약하다
  - [오답 · 함정: 앱 설정 우선] 앱 설정과 레이어 강도는 관계없습니다. 숨김이 세션 레이어에만 있었던 것이 원인입니다.
- **B.** Overnight, the asset file was reverted by USD / 밤사이 USD가 에셋 파일을 되돌렸다
  - [오답 · 함정: 자동 되돌림] USD는 파일을 스스로 되돌리지 않습니다. 변경이 애초에 파일에 저장되지 않았습니다.
- **C.** Hidden prims reappear after 12 hours by design / 숨긴 프림은 12시간 뒤 다시 나타나도록 설계됐다
  - [오답 · 함정: 시간 제한] 그런 규칙은 없습니다. 임시 레이어에 적혀 있었을 뿐입니다.
- **D.** The hide was in the unsaved session layer / 숨김이 저장되지 않는 세션 레이어에 있었다 ✅
  - [정답] 뷰어의 임시 변경은 세션 레이어에 들어가고, 세션 레이어는 기본적으로 저장되지 않아 닫으면 사라집니다.

<details><summary>종합 해설</summary>

정답: D. 세션 레이어의 변경은 저장하지 않으면 사라집니다.  
  
왜 그런가요?  
세션 레이어는 스테이지를 열 때 함께 생기는 임시 레이어로, 뷰어에서 잠깐 숨겨 보는 변경이 여기에 들어갑니다. 기본적으로 저장되지 않으므로 앱을 닫으면 사라집니다.  
  
기억 팁: 세션 = 닫으면 사라짐.  
  
다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 5단계 '알아 둘 레이어 두 가지: 루트 레이어와 세션 레이어'

</details>

### Q-D1-104 · 1.1 · Intermediate · 적용 · doc-verified

A script must find which layer authored the winning value of /Line/Belt.speed and print it in a report. What should it inspect first?

> 스크립트가 /Line/Belt.speed의 최종 값을 어느 레이어가 적었는지 찾아 보고서에 적어야 합니다. 먼저 무엇을 확인해야 합니까?

- **A.** The top entry of the property stack / property stack의 맨 위 항목 ✅
  - [정답] property stack은 오피니언을 준 위치를 강한 순서로 보여 주므로, 값을 가진 맨 위 항목이 출처입니다.
- **B.** The last layer in the subLayers list / subLayers 목록의 마지막 레이어
  - [오답 · 함정: 마지막 = 이김] 서브레이어 목록은 앞이 강합니다. 마지막 레이어는 가장 약한 쪽입니다.
- **C.** The file with the newest modified time / 수정 시각이 가장 최근인 파일
  - [오답 · 함정: 최신 파일] 수정 시각은 강도와 관계없습니다. 구조가 이긴 쪽을 정합니다.
- **D.** A flattened copy of the whole stage / 스테이지 전체를 평탄화한 복사본
  - [오답 · 함정: 평탄화로 확인] 평탄화하면 모든 레이어가 하나로 합쳐져 어느 레이어가 값을 적었는지 사라집니다.

<details><summary>종합 해설</summary>

정답: A. 출처는 property stack의 맨 위 항목입니다.  
  
왜 그런가요?  
attr.GetPropertyStack()은 그 어트리뷰트에 오피니언을 준 위치를 강한 순서로 돌려줍니다. 목록에서 실제 값을 가진 가장 위 항목이 최종 값의 출처입니다.  
  
기억 팁: 맨 위 = 승자.  
  
다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 7단계 '값의 출처를 확인하는 도구'

</details>

### Q-D1-105 · 1.1 · Intermediate · 분석 · doc-verified

Two artists argue: one says the stage 'is' shot.usda; the other says it is everything shot.usda pulls in. Who is right?

> 두 아티스트가 다툽니다. 한 명은 스테이지가 shot.usda '그 자체'라고 하고, 다른 한 명은 shot.usda가 가져오는 모든 것이라고 합니다. 누가 맞습니까?

- **A.** The first; a stage is just one file / 첫 번째. 스테이지는 파일 하나일 뿐이다
  - [오답 · 함정: 스테이지 = 파일] 파일 하나는 레이어입니다. 스테이지는 연결된 레이어를 합친 결과입니다.
- **B.** The second; it composes every linked layer / 두 번째. 연결된 레이어를 모두 합친다 ✅
  - [정답] shot.usda는 시작점(루트 레이어)일 뿐이고, 스테이지는 그것이 연결한 레이어까지 모두 합친 결과입니다.
- **C.** Neither; a stage is the session layer only / 둘 다 아니다. 스테이지는 세션 레이어뿐이다
  - [오답 · 함정: 스테이지 = 세션] 세션 레이어는 스테이지에 속한 레이어 하나일 뿐입니다.
- **D.** Both; the two descriptions mean the same / 둘 다 맞다. 두 설명은 같은 뜻이다
  - [오답 · 함정: 같은 뜻] 파일 하나와 합친 결과는 다릅니다. 연결된 레이어가 있으면 차이가 큽니다.

<details><summary>종합 해설</summary>

정답: B. 스테이지는 루트에서 시작해 연결된 모든 레이어를 합친 결과입니다.  
  
왜 그런가요?  
파일 하나를 열면 그 파일이 연결한 다른 레이어까지 모두 합쳐져 하나의 스테이지가 됩니다. 처음 연 파일은 루트 레이어로서 그중 하나입니다.  
  
기억 팁: 루트는 시작점, 스테이지는 전체.  
  
다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 2단계 '스테이지: 레이어를 합친 최종 장면'

</details>

### Q-D1-106 · 1.1 · Advanced · 분석 · doc-verified

A cell has 40 robots, each assembled from 3 layers, all inside one shot. A dashboard shows '121 layers, 40 robot prims'. A new hire thinks one of the numbers is a bug. What do you tell them?

> 한 셀에 로봇 40대가 있고, 각 로봇은 레이어 3개로 조립되며 모두 한 샷 안에 있습니다. 대시보드에 '레이어 121개, 로봇 프림 40개'가 나옵니다. 신입이 둘 중 하나가 버그라고 생각합니다. 무엇이라고 말해야 합니까?

- **A.** Both fit; layers and prims are counted apart / 둘 다 맞을 수 있다. 레이어와 프림은 따로 센다 ✅
  - [정답] 레이어 120개(40×3)와 샷 루트 1개로 121개, 로봇은 각자 프림 하나로 40개라 서로 맞습니다.
- **B.** Prims must equal layers, so 121 robots exist / 프림 수는 레이어 수와 같아야 하니 로봇은 121대다
  - [오답 · 함정: 파일 = 물체] 레이어 3개가 로봇 하나를 함께 정하므로 프림 수와 레이어 수는 같지 않습니다.
- **C.** Layers must equal prims, so only 40 layers exist / 레이어 수는 프림 수와 같아야 하니 레이어는 40개다
  - [오답 · 함정: 물체 = 파일] 로봇마다 레이어 3개를 쓰므로 레이어가 더 많은 것이 정상입니다.
- **D.** Counting only works after flattening the shot / 샷을 평탄화한 뒤에만 셀 수 있다
  - [오답 · 함정: 평탄화 필요] 합성된 스테이지에서 프림을 세고 레이어 스택에서 레이어를 세면 됩니다.

<details><summary>종합 해설</summary>

정답: A. 레이어 수와 프림 수는 따로 세며, 이 숫자는 서로 맞습니다.  
  
왜 그런가요?  
한 프림을 여러 레이어가 나눠 정할 수 있으므로 레이어 수가 프림 수보다 많을 수 있습니다. 반대로 한 레이어에 프림 수백 개가 있을 수도 있습니다.  
  
기억 팁: 파일 수 ≠ 물체 수.  
  
다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 6단계 '시험 포인트: 파일 수와 물체 수는 다르다'

</details>

### Q-D1-107 · 1.1 · Advanced · 분석 · 심화 · code-verified

A reviewer writes a temporary value into the session layer and then clears that layer. What does this code print?

> 리뷰어가 세션 레이어에 임시 값을 적은 뒤 그 레이어를 비웁니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
stage = Usd.Stage.CreateInMemory()
attr = stage.DefinePrim("/Belt").CreateAttribute("speed", Sdf.ValueTypeNames.Double)
attr.Set(1.0)
stage.SetEditTarget(stage.GetSessionLayer())
attr.Set(2.0)
first = attr.Get()
stage.GetSessionLayer().Clear()
print(first, attr.Get())
```

- **A.** 2.0 2.0
  - [오답 · 함정: 세션 값이 루트에 저장됨] 세션에 쓴 값은 루트로 옮겨지지 않습니다. 세션을 비우면 사라집니다.
- **B.** 1.0 1.0
  - [오답 · 함정: 루트가 강함] 세션 레이어는 루트 레이어보다 강합니다. 비우기 전에는 세션의 2.0이 이깁니다.
- **C.** 2.0 1.0 ✅
  - [정답] 세션 레이어가 루트보다 강해 처음에는 2.0이 보이고, 세션을 비우면 루트에 남아 있던 1.0이 다시 보입니다.
- **D.** 2.0 None
  - [오답 · 함정: 루트 값도 지워짐] 세션 레이어를 비워도 루트 레이어의 1.0은 그대로 남아 있습니다.

<details><summary>종합 해설</summary>

정답: C. 세션 2.0이 먼저 보이고, 세션을 비우면 루트의 1.0이 드러납니다.  
  
왜 그런가요?  
세션 레이어는 루트보다 강한 임시 레이어입니다. 여기에 적은 값은 루트의 값을 지우지 않고 가릴 뿐이라, 세션을 비우면 원래 값이 다시 보입니다.  
  
기억 팁: 세션은 덧씌우기, 걷어 내면 원래대로.  
  
다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 5단계 '알아 둘 레이어 두 가지: 루트 레이어와 세션 레이어'

</details>

### Q-D1-108 · 1.1 · Advanced · 분석 · doc-verified

A lead proposes: 'To debug faster, always flatten every shot before review, and read values from the flat file.' What is the main cost of this policy?

> 리드가 '디버깅을 빠르게 하려고 리뷰 전에 모든 샷을 평탄화하고 평탄화 파일에서 값을 읽자'고 제안합니다. 이 방침의 가장 큰 대가는 무엇입니까?

- **A.** Flattened files can no longer be opened / 평탄화 파일은 더 이상 열 수 없다
  - [오답 · 함정: 열 수 없음] 평탄화 파일도 정상 레이어라 열 수 있습니다. 문제는 출처 정보입니다.
- **B.** You lose which layer authored each value / 각 값을 어느 레이어가 적었는지 잃는다 ✅
  - [정답] 평탄화하면 모든 레이어가 하나로 합쳐져 출처 정보가 사라집니다. 디버깅에 가장 중요한 정보입니다.
- **C.** Flattening changes every attribute value / 평탄화하면 모든 어트리뷰트 값이 바뀐다
  - [오답 · 함정: 값이 바뀜] 평탄화는 현재 합성 결과를 그대로 굽습니다. 값 자체는 같습니다.
- **D.** Flattening removes all prims from the scene / 평탄화하면 장면의 프림이 모두 사라진다
  - [오답 · 함정: 프림 삭제] 프림은 남습니다. 사라지는 것은 레이어 구분입니다.

<details><summary>종합 해설</summary>

정답: B. 평탄화의 대가는 출처(레이어) 정보 손실입니다.  
  
왜 그런가요?  
값의 출처는 property stack이나 usdview로 확인합니다. 평탄화하면 모든 레이어가 하나로 합쳐져 출처 정보가 사라지므로, 디버깅용으로 쓰면 오히려 원인을 찾기 어렵습니다.  
  
기억 팁: 평탄화 = 출처를 지운다.  
  
다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 7단계 '값의 출처를 확인하는 도구'

</details>

### Q-D1-109 · 1.2 · Beginner · 기억 · doc-verified

Which keyword begins a relationship declaration in a .usda file?

> .usda 파일에서 릴레이션십 선언은 어떤 키워드로 시작합니까?

- **A.** rel ✅
  - [정답] USDA에서 릴레이션십은 rel 키워드로 선언합니다. 예: rel material:binding = </World/Looks/Steel>.
- **B.** def
  - [오답 · 함정: 프림 정의와 혼동] def는 프림을 정의할 때 쓰는 키워드입니다. 프로퍼티 선언이 아닙니다.
- **C.** over
  - [오답 · 함정: 오버와 혼동] over는 프림에 덧붙이는 오피니언을 적을 때 씁니다. 릴레이션십 선언이 아닙니다.
- **D.** attr
  - [오답 · 함정: 없는 키워드] 어트리뷰트는 attr이 아니라 double, float3 같은 값 타입 이름으로 선언합니다.

<details><summary>종합 해설</summary>

정답: A. 릴레이션십은 rel로 시작합니다.  
  
왜 그런가요?  
텍스트 레이어에서 릴레이션십은 rel 키워드로, 어트리뷰트는 double, token 같은 값 타입 이름으로 선언합니다. 줄 맨 앞 단어만 봐도 둘을 구분할 수 있습니다.  
  
기억 팁: rel = 화살표.  
  
다시 볼 곳: 레슨 「어트리뷰트와 릴레이션십」 6단계 'USDA에서 알아보기'

</details>

### Q-D1-110 · 1.2 · Beginner · 기억 · doc-verified

A gripper stores its open/closed state as one word from a fixed set, such as open or closed. Which value type fits best?

> 그리퍼가 열림/닫힘 상태를 open, closed처럼 정해진 단어 중 하나로 저장합니다. 가장 알맞은 값 타입은 무엇입니까?

- **A.** point3f[]
  - [오답 · 함정: 배열 타입] point3f[]는 3차원 점들의 배열입니다. 단어 하나를 담지 않습니다.
- **B.** asset
  - [오답 · 함정: asset 용도 혼동] asset은 텍스처 같은 파일 경로를 담는 타입입니다. 상태 이름에는 맞지 않습니다.
- **C.** token ✅
  - [정답] token은 정해진 이름 중 하나를 담는 타입이라 상태 이름 같은 값에 알맞습니다.
- **D.** color3f
  - [오답 · 함정: 색 타입] color3f는 RGB 색을 담는 타입입니다. 열림/닫힘 같은 상태 이름에는 맞지 않습니다.

<details><summary>종합 해설</summary>

정답: C. 정해진 이름 중 하나는 token에 담습니다.  
  
왜 그런가요?  
어트리뷰트는 타입이 정해진 값을 담습니다. token은 정해진 이름 집합의 값, string은 자유 문자열, asset은 파일 경로, color3f는 색, point3f[]는 점 배열입니다.  
  
기억 팁: 고정된 이름 = token.  
  
다시 볼 곳: 레슨 「어트리뷰트와 릴레이션십」 1단계 '어트리뷰트: 타입이 정해진 값'

</details>

### Q-D1-111 · 1.2 · Beginner · 이해 · doc-verified

A joint must say which two robot links it connects. Which kind of property carries those links?

> 조인트가 어떤 두 로봇 링크를 연결하는지 나타내야 합니다. 그 링크들을 담는 프로퍼티는 무엇입니까?

- **A.** A float3 attribute with link positions / 링크 위치를 담은 float3 어트리뷰트
  - [오답 · 함정: 위치 값] 위치 값은 어느 링크인지 가리키지 못합니다. 대상을 가리키는 것은 릴레이션십입니다.
- **B.** A string attribute listing link names / 링크 이름을 나열한 문자열 어트리뷰트
  - [오답 · 함정: 문자열 경로] 문자열은 단순한 글자라 레퍼런스로 옮겨도 경로가 바뀌지 않습니다. 대상 연결은 릴레이션십으로 합니다.
- **C.** Relationships such as body0 and body1 / body0, body1 같은 릴레이션십 ✅
  - [정답] 조인트는 body0/body1 릴레이션십으로 두 링크 프림을 가리킵니다.
- **D.** Child prims copied from each link / 각 링크에서 복사한 자식 프림
  - [오답 · 함정: 복사] 복사하면 링크 프림이 둘로 늘어날 뿐 두 링크를 잇는 연결이 되지 않습니다.

<details><summary>종합 해설</summary>

정답: C. 조인트는 릴레이션십(body0/body1)으로 링크를 가리킵니다.  
  
왜 그런가요?  
조인트는 메시의 속성이 아니라 별도의 프림이며, body0/body1 릴레이션십으로 두 링크를 연결합니다. 회전 한계 같은 숫자는 어트리뷰트에 담습니다.  
  
기억 팁: 연결 = 릴레이션십, 숫자 = 어트리뷰트.  
  
다시 볼 곳: 레슨 「어트리뷰트와 릴레이션십」 7단계 '로보틱스 예: 조인트'

</details>

### Q-D1-112 · 1.2 · Beginner · 이해 · doc-verified

Can one relationship on a light-linking prim target five different lamp prims at once?

> 조명 연결 프림의 릴레이션십 하나가 램프 프림 다섯 개를 한꺼번에 가리킬 수 있습니까?

- **A.** Only when the targets are attributes / 타깃이 어트리뷰트일 때만
  - [오답 · 함정: 타깃 종류 조건] 프림이든 프로퍼티든 여러 타깃을 담을 수 있습니다.
- **B.** No; each relationship holds exactly one target / 없다. 릴레이션십은 타깃을 하나만 가진다
  - [오답 · 함정: 타깃 하나] 릴레이션십은 타깃 목록을 담습니다. 여러 대상을 가리킬 수 있습니다.
- **C.** Only if the five lamps share one parent / 다섯 램프가 같은 부모를 가질 때만
  - [오답 · 함정: 같은 부모 조건] 타깃의 위치 관계는 조건이 아닙니다. 어떤 경로든 여러 개 담을 수 있습니다.
- **D.** Yes; one relationship can hold many targets / 있다. 릴레이션십 하나에 타깃 여러 개 ✅
  - [정답] 릴레이션십 하나는 여러 타깃을 가질 수 있습니다. 예: rel targets = [</A>, </B>].

<details><summary>종합 해설</summary>

정답: D. 릴레이션십 하나에 여러 타깃을 둘 수 있습니다.  
  
왜 그런가요?  
릴레이션십은 다른 프림이나 프로퍼티를 가리키는 경로 목록을 담습니다. 하나의 릴레이션십으로 여러 대상을 동시에 가리킬 수 있습니다.  
  
기억 팁: 화살표 묶음도 하나의 릴레이션십.  
  
다시 볼 곳: 레슨 「어트리뷰트와 릴레이션십」 3단계 '릴레이션십: 다른 대상을 가리키는 경로'

</details>

### Q-D1-113 · 1.2 · Beginner · 기억 · doc-verified

Which value type is intended for the path of a texture image file?

> 텍스처 이미지 파일의 경로를 담도록 만들어진 값 타입은 무엇입니까?

- **A.** token
  - [오답 · 함정: 이름 타입] token은 정해진 이름 값에 씁니다. 파일 경로를 위한 타입이 아닙니다.
- **B.** asset ✅
  - [정답] asset 타입은 파일 경로를 담기 위한 타입이라, 도구가 그 값을 파일 의존성으로 인식할 수 있습니다.
- **C.** double
  - [오답 · 함정: 숫자 타입] double은 실수 값을 담는 타입입니다. 파일 경로를 담는 용도가 아닙니다.
- **D.** rel
  - [오답 · 함정: 릴레이션십] rel은 장면 안의 프림·프로퍼티를 가리킵니다. 디스크 파일 경로가 아닙니다.

<details><summary>종합 해설</summary>

정답: B. 파일 경로는 asset 타입에 담습니다.  
  
왜 그런가요?  
어트리뷰트 타입에는 double, float3, color3f, token, string과 함께 파일 경로용 asset이 있습니다. 텍스처 경로는 asset으로 적어야 의존성 검사에서도 찾을 수 있습니다.  
  
기억 팁: 파일 경로 = asset.  
  
다시 볼 곳: 레슨 「어트리뷰트와 릴레이션십」 1단계 '어트리뷰트: 타입이 정해진 값'

</details>

### Q-D1-114 · 1.2 · Beginner · 이해 · doc-verified

A schema declares 'uniform token axis'. What does uniform promise about axis?

> 스키마가 'uniform token axis'를 선언합니다. uniform은 axis에 대해 무엇을 약속합니까?

- **A.** It can hold any type, not just token / token 말고 어떤 타입도 담을 수 있다
  - [오답 · 함정: 타입 자유] 타입은 token으로 정해져 있습니다. uniform은 시간 변화 여부입니다.
- **B.** Every prim must use the same axis / 모든 프림이 같은 축을 써야 한다
  - [오답 · 함정: 모두 같은 값] uniform은 프림끼리 값이 같다는 뜻이 아닙니다. 시간 변화가 없다는 뜻입니다.
- **C.** Its value does not change over time / 값이 시간에 따라 변하지 않는다 ✅
  - [정답] uniform 변형성은 그 어트리뷰트가 시간에 따라 변하지 않는 값임을 뜻합니다.
- **D.** It points to another prim like a rel / rel처럼 다른 프림을 가리킨다
  - [오답 · 함정: 릴레이션십과 혼동] uniform은 어트리뷰트의 성질입니다. 가리키는 기능은 릴레이션십입니다.

<details><summary>종합 해설</summary>

정답: C. uniform = 시간에 따라 변하지 않음.  
  
왜 그런가요?  
어트리뷰트는 기본값과 타임 샘플로 시간에 따라 변할 수 있지만, uniform으로 선언된 어트리뷰트는 시간에 따라 변하지 않는 값을 뜻합니다.  
  
기억 팁: uniform = 고정, varying = 변할 수 있음.  
  
다시 볼 곳: 레슨 「어트리뷰트와 릴레이션십」 2단계 '어트리뷰트는 시간에 따라 변할 수 있다'

</details>

### Q-D1-115 · 1.2 · Intermediate · 적용 · doc-verified

A motor's torque rises and falls during a 10-second pick cycle and must be animated. Which property fits?

> 모터 토크가 10초짜리 집기 동작 동안 오르내리며 애니메이션되어야 합니다. 알맞은 프로퍼티는 무엇입니까?

- **A.** A string attribute holding a curve name / 곡선 이름을 담은 문자열 어트리뷰트
  - [오답 · 함정: 이름만 저장] 곡선 이름은 값의 변화를 담지 못합니다. 시간별 값이 필요합니다.
- **B.** A relationship to a torque prim / 토크 프림을 가리키는 릴레이션십
  - [오답 · 함정: 릴레이션십 애니메이션] 릴레이션십은 타임 샘플을 가질 수 없고 값을 담지도 않습니다.
- **C.** A uniform attribute updated by hand / 손으로 고치는 uniform 어트리뷰트
  - [오답 · 함정: uniform 사용] uniform은 시간에 따라 변하지 않는 값입니다. 애니메이션에 맞지 않습니다.
- **D.** An attribute with time samples / 타임 샘플이 있는 어트리뷰트 ✅
  - [정답] 어트리뷰트는 시간별 값(타임 샘플)을 가질 수 있어 변하는 토크를 표현할 수 있습니다.

<details><summary>종합 해설</summary>

정답: D. 변하는 값은 타임 샘플이 있는 어트리뷰트에 담습니다.  
  
왜 그런가요?  
어트리뷰트는 기본값과 시간별 값(time samples)을 가질 수 있어 애니메이션이 가능합니다. 릴레이션십은 타임 샘플을 가질 수 없습니다.  
  
기억 팁: 움직이는 값 = 어트리뷰트 + 샘플.  
  
다시 볼 곳: 레슨 「어트리뷰트와 릴레이션십」 2단계 '어트리뷰트는 시간에 따라 변할 수 있다', 4단계 '릴레이션십은 타임 샘플을 가질 수 없다'

</details>

### Q-D1-116 · 1.2 · Intermediate · 적용 · doc-verified

A tracking camera must follow Robot_A for the first 100 frames and Robot_B afterwards. What design works in OpenUSD?

> 추적 카메라가 처음 100프레임은 Robot_A를, 그 뒤에는 Robot_B를 따라가야 합니다. OpenUSD에서 통하는 설계는 무엇입니까?

- **A.** Time-sample the relationship's targets / 릴레이션십 타깃에 타임 샘플 적용
  - [오답 · 함정: 릴레이션십 샘플] 릴레이션십은 타임 샘플을 가질 수 없어 시간에 따라 타깃을 바꿀 수 없습니다.
- **B.** Target both, and time-sample which one is active / 둘 다 타깃으로 두고, 쓸 쪽을 샘플로 정하기 ✅
  - [정답] 릴레이션십은 시간에 따라 바뀔 수 없으므로, 두 타깃을 두고 선택 값을 타임 샘플 어트리뷰트로 표현합니다.
- **C.** Store each robot's path in a string per frame / 프레임마다 로봇 경로를 문자열로 저장
  - [오답 · 함정: 문자열 경로] 문자열은 단순한 글자라 레퍼런스 시 경로가 맞춰지지 않고 관계로 인식되지도 않습니다.
- **D.** Rename Robot_B to Robot_A at frame 100 / 100프레임에서 Robot_B 이름을 Robot_A로 변경
  - [오답 · 함정: 이름 바꾸기] 프림 경로는 시간에 따라 바뀌지 않습니다. 이름을 바꾸면 다른 프림이 됩니다.

<details><summary>종합 해설</summary>

정답: B. 타깃은 둘 다 두고, 어느 쪽을 쓸지는 샘플 어트리뷰트로 정합니다.  
  
왜 그런가요?  
릴레이션십은 타임 샘플을 가질 수 없어 시간에 따라 다른 대상을 가리키지 못합니다. 대신 두 타깃을 두고, 어느 쪽을 쓸지를 타임 샘플이 있는 어트리뷰트로 표현합니다.  
  
기억 팁: 화살표는 고정, 선택은 샘플로.  
  
다시 볼 곳: 레슨 「어트리뷰트와 릴레이션십」 4단계 '릴레이션십은 타임 샘플을 가질 수 없다'

</details>

### Q-D1-117 · 1.2 · Intermediate · 분석 · doc-verified

A tool saved "/Kit/Looks/Chrome" into a string attribute named lookPath. After /Kit is referenced at /Cell/Kit_02, the look is not found. Why?

> 도구가 "/Kit/Looks/Chrome"을 문자열 어트리뷰트 lookPath에 저장했습니다. /Kit을 /Cell/Kit_02로 레퍼런스한 뒤 그 룩을 찾지 못합니다. 왜 그렇습니까?

- **A.** The look must be stored as a token instead / 룩을 token으로 저장해야 했다
  - [오답 · 함정: token이면 해결] token도 글자일 뿐 경로를 다시 매핑하지 않습니다.
- **B.** String attributes are deleted by references / 레퍼런스가 문자열 어트리뷰트를 지워 버린다
  - [오답 · 함정: 문자열 삭제] 값은 그대로 따라옵니다. 문제는 경로가 옛 위치를 가리킨다는 것입니다.
- **C.** The string kept /Kit/... and was not remapped / 문자열이 옛 경로 /Kit/...로 남았다 ✅
  - [정답] 문자열은 단순한 글자라 레퍼런스해도 경로가 바뀌지 않습니다. 릴레이션십이었다면 /Cell/Kit_02/...로 바뀌었습니다.
- **D.** References never bring materials along / 레퍼런스는 재질을 절대 가져오지 않는다
  - [오답 · 함정: 재질 누락] 레퍼런스는 /Kit 아래 재질도 함께 가져옵니다. 경로가 옛 이름일 뿐입니다.

<details><summary>종합 해설</summary>

정답: C. 문자열 경로는 다시 매핑되지 않습니다.  
  
왜 그런가요?  
릴레이션십의 타깃은 레퍼런스로 옮겨지면 새 위치에 맞게 바뀌지만, 문자열에 적은 경로는 그냥 글자라 옛 경로(/Kit/...)를 그대로 가리킵니다.  
  
기억 팁: 경로는 글자 말고 화살표로.  
  
다시 볼 곳: 레슨 「어트리뷰트와 릴레이션십」 5단계 '왜 문자열 대신 릴레이션십을 쓸까'

</details>

### Q-D1-118 · 1.2 · Intermediate · 분석 · doc-verified

An asset /Arm has rel camera = </Arm/Cam> and rel table = </Lab/Table>. It is referenced at /Cell/Arm_3. Which target is most likely to break?

> 에셋 /Arm에 rel camera = </Arm/Cam>과 rel table = </Lab/Table>이 있습니다. 이 에셋을 /Cell/Arm_3으로 레퍼런스합니다. 깨질 가능성이 가장 큰 타깃은 무엇입니까?

- **A.** table, since /Lab is outside /Arm / /Arm 밖의 /Lab을 가리키는 table ✅
  - [정답] 레퍼런스된 서브트리 밖을 가리키던 타깃은 새 위치에서 존재하지 않을 수 있습니다. camera는 /Cell/Arm_3/Cam으로 바뀝니다.
- **B.** camera, since it points inside the asset / 에셋 안을 가리키는 camera
  - [오답 · 함정: 안쪽이 깨짐] 안쪽 타깃은 새 위치(/Cell/Arm_3/Cam)로 다시 매핑되어 유지됩니다.
- **C.** Both, since references drop relationships / 둘 다. 레퍼런스는 릴레이션십을 버린다
  - [오답 · 함정: 모두 깨짐] 레퍼런스는 릴레이션십을 버리지 않습니다. 안쪽 타깃은 잘 따라옵니다.
- **D.** Neither, since all targets are remapped / 둘 다 아니다. 모든 타깃이 다시 매핑된다
  - [오답 · 함정: 모두 매핑] 범위 밖 타깃은 레퍼런스로 따라오는 대상이 없어 다시 매핑할 수 없습니다.

<details><summary>종합 해설</summary>

정답: A. 범위 밖 타깃(table)이 깨지기 쉽습니다.  
  
왜 그런가요?  
레퍼런스하면 에셋 안을 가리키던 타깃은 새 위치로 다시 매핑되지만, 레퍼런스된 서브트리 밖을 가리키던 타깃은 새 장면에 없을 수 있습니다. 에셋의 릴레이션십은 안쪽만 가리키게 설계합니다.  
  
기억 팁: 안쪽은 따라오고, 바깥은 끊긴다.  
  
다시 볼 곳: 레슨 「어트리뷰트와 릴레이션십」 5단계 '왜 문자열 대신 릴레이션십을 쓸까'

</details>

### Q-D1-119 · 1.2 · Beginner · 이해 · doc-verified

Which pair correctly contrasts attributes and relationships?

> 어트리뷰트와 릴레이션십을 바르게 대비한 것은 무엇입니까?

- **A.** Relationships are prims; attributes are layers / 릴레이션십은 프림, 어트리뷰트는 레이어
  - [오답 · 함정: 종류 혼동] 둘 다 프림에 속한 프로퍼티입니다. 프림이나 레이어가 아닙니다.
- **B.** Attributes hold targets; relationships hold numbers / 어트리뷰트는 타깃, 릴레이션십은 숫자
  - [오답 · 함정: 역할 뒤바뀜] 거꾸로입니다. 숫자는 어트리뷰트, 타깃은 릴레이션십입니다.
- **C.** Both can hold time samples equally / 둘 다 타임 샘플을 똑같이 가질 수 있다
  - [오답 · 함정: 둘 다 샘플] 릴레이션십은 타임 샘플을 가질 수 없습니다. 샘플은 어트리뷰트만 가집니다.
- **D.** Attributes hold typed values; relationships hold targets / 어트리뷰트는 타입 값, 릴레이션십은 타깃 ✅
  - [정답] 어트리뷰트는 타입이 정해진 값을, 릴레이션십은 다른 프림·프로퍼티를 가리키는 경로를 담습니다.

<details><summary>종합 해설</summary>

정답: D. 어트리뷰트 = 값, 릴레이션십 = 가리키는 경로.  
  
왜 그런가요?  
프로퍼티는 두 종류입니다. 어트리뷰트는 질량·크기·색 같은 타입 값을 담고 시간에 따라 변할 수 있습니다. 릴레이션십은 대상 경로를 담고 타임 샘플을 가질 수 없습니다.  
  
기억 팁: 라벨 = 어트리뷰트, 화살표 = 릴레이션십.  
  
다시 볼 곳: 레슨 「어트리뷰트와 릴레이션십」 3단계 '릴레이션십: 다른 대상을 가리키는 경로', 4단계 '릴레이션십은 타임 샘플을 가질 수 없다'

</details>

### Q-D1-120 · 1.2 · Intermediate · 적용 · doc-verified

A safety layer must point at both the light curtain prim and the emergency-stop prim of a cell. Which USDA line expresses this?

> 안전 레이어가 셀의 라이트 커튼 프림과 비상 정지 프림을 함께 가리켜야 합니다. 이를 표현하는 USDA 줄은 무엇입니까?

- **A.** rel guards = [</Cell/Curtain>, </Cell/EStop>] ✅
  - [정답] rel로 선언한 릴레이션십 하나에 라이트 커튼과 비상 정지 타깃 두 개를 대괄호 목록으로 담습니다.
- **B.** string guards = "/Cell/Curtain /Cell/EStop"
  - [오답 · 함정: 문자열 경로] 문자열은 글자일 뿐이라 레퍼런스 시 다시 매핑되지 않고 관계로 인식되지 않습니다.
- **C.** token guards = "Curtain_EStop"
  - [오답 · 함정: 이름 합치기] token은 이름 값일 뿐 대상을 가리키지 않습니다.
- **D.** def guards = </Cell/Curtain>
  - [오답 · 함정: def 오용] def는 프림을 정의하는 키워드입니다. 프로퍼티를 선언하지 않습니다.

<details><summary>종합 해설</summary>

정답: A. rel 하나에 타깃 목록을 담습니다.  
  
왜 그런가요?  
릴레이션십은 rel 키워드로 선언하고, 하나에 여러 타깃을 대괄호 목록으로 담을 수 있습니다.  
  
기억 팁: 여러 대상 = rel 목록.  
  
다시 볼 곳: 레슨 「어트리뷰트와 릴레이션십」 3단계 '릴레이션십: 다른 대상을 가리키는 경로', 6단계 'USDA에서 알아보기'

</details>

### Q-D1-121 · 1.2 · Advanced · 분석 · 심화 · code-verified

What does this code print?

> 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
asset = Sdf.Layer.CreateAnonymous("bot.usda")
asset.ImportFromString('''#usda 1.0
(defaultPrim = "Bot")
def "Bot" {
    rel look = </Bot/Looks/Steel>
    string lookPath = "/Bot/Looks/Steel"
    def "Looks" {
        def "Steel" {
        }
    }
}''')
stage = Usd.Stage.CreateInMemory()
bot = stage.DefinePrim("/Cell/Bot")
bot.GetReferences().AddReference(asset.identifier)
print(bot.GetRelationship("look").GetTargets(), bot.GetAttribute("lookPath").Get())
```

- **A.** [Sdf.Path('/Cell/Bot/Looks/Steel')] /Bot/Looks/Steel ✅
  - [정답] 레퍼런스 뒤 릴레이션십 타깃은 /Cell/Bot/...으로 다시 매핑되지만, 문자열 값은 /Bot/...이 그대로 남습니다.
- **B.** [Sdf.Path('/Bot/Looks/Steel')] /Bot/Looks/Steel
  - [오답 · 함정: 타깃도 그대로] 릴레이션십 타깃은 레퍼런스된 위치에 맞게 바뀝니다.
- **C.** [Sdf.Path('/Cell/Bot/Looks/Steel')] /Cell/Bot/Looks/Steel
  - [오답 · 함정: 문자열도 매핑] 문자열은 단순한 글자라 다시 매핑되지 않습니다.
- **D.** [] /Bot/Looks/Steel
  - [오답 · 함정: 타깃이 끊김] 타깃이 에셋 안쪽을 가리키므로 끊기지 않고 새 위치로 바뀝니다.

<details><summary>종합 해설</summary>

정답: A. 릴레이션십 타깃만 새 위치로 바뀌고 문자열은 그대로입니다.  
  
왜 그런가요?  
릴레이션십의 타깃 경로는 컴포지션에서 의미가 유지되어 레퍼런스된 위치로 다시 매핑됩니다. 문자열 어트리뷰트에 적은 경로는 글자일 뿐이라 바뀌지 않습니다.  
  
기억 팁: 화살표는 따라오고, 글자는 그대로.  
  
다시 볼 곳: 레슨 「어트리뷰트와 릴레이션십」 5단계 '왜 문자열 대신 릴레이션십을 쓸까'

</details>

### Q-D1-122 · 1.2 · Advanced · 분석 · doc-verified

A pipeline stores each robot's assigned charging dock as a string path. After docks are reorganized under /Site/Docks, many robots point at nothing. Which redesign removes this class of bug?

> 파이프라인이 로봇마다 배정된 충전 도크를 문자열 경로로 저장합니다. 도크를 /Site/Docks 아래로 재정리한 뒤 많은 로봇이 아무것도 가리키지 않습니다. 이런 종류의 버그를 없애는 설계는 무엇입니까?

- **A.** Store the path in customData / 경로를 customData에 저장
  - [오답 · 함정: 메타데이터 저장] customData는 기록용이라 관계로 다뤄지지 않고 다시 매핑되지도 않습니다.
- **B.** Store the dock path as a token / 도크 경로를 token으로 저장
  - [오답 · 함정: token이면 해결] token도 글자일 뿐이라 경로가 바뀌어도 따라가지 않습니다.
- **C.** Store the dock's index number / 도크 번호를 숫자로 저장
  - [오답 · 함정: 번호로 대체] 번호는 재정리 때 의미가 바뀔 수 있고 대상을 가리키지도 않습니다.
- **D.** Store it as a relationship target / 도크를 릴레이션십 타깃으로 저장 ✅
  - [정답] 릴레이션십 타깃은 장면의 관계로 인식되어 레퍼런스 시 다시 매핑되고, 도구가 끊어진 타깃을 검사할 수도 있습니다.

<details><summary>종합 해설</summary>

정답: D. 대상을 가리키는 데이터는 릴레이션십으로 저장합니다.  
  
왜 그런가요?  
문자열에 적은 경로는 단순한 글자라 장면 구조가 바뀌거나 레퍼런스될 때 따라가지 못합니다. 릴레이션십은 컴포지션에서 타깃 의미가 유지됩니다.  
  
기억 팁: 가리키기는 rel로.  
  
다시 볼 곳: 레슨 「어트리뷰트와 릴레이션십」 5단계 '왜 문자열 대신 릴레이션십을 쓸까'

</details>

### Q-D1-123 · 1.2 · Beginner · 기억 · doc-verified

A mesh uses a steel material. In OpenUSD, which kind of property records which material the mesh uses?

> 메시가 강철 재질을 씁니다. OpenUSD에서 메시가 어떤 재질을 쓰는지 기록하는 프로퍼티는 무엇입니까?

- **A.** The file name of the mesh's layer / 메시가 든 레이어의 파일 이름
  - [오답 · 함정: 파일 이름] 파일 이름은 재질 연결 정보가 아닙니다. 장면 안의 관계는 릴레이션십이 담습니다.
- **B.** A color3f attribute on the mesh / 메시에 적은 color3f 색 어트리뷰트
  - [오답 · 함정: 색 = 재질] 색 값은 재질 프림 자체를 가리키지 않습니다. 재질 연결은 릴레이션십입니다.
- **C.** A child prim named after the material / 재질 이름을 붙인 메시의 자식 프림
  - [오답 · 함정: 자식 프림] 자식 프림을 만들어도 재질과 연결되지 않습니다. 연결은 프로퍼티로 표현합니다.
- **D.** A relationship like material:binding / material:binding 릴레이션십 ✅
  - [정답] 재질 바인딩은 메시에서 재질 프림을 가리키는 릴레이션십(material:binding)입니다.

<details><summary>종합 해설</summary>

정답: D. 재질 연결은 material:binding 릴레이션십입니다.  
  
왜 그런가요?  
릴레이션십은 다른 프림이나 프로퍼티를 가리키는 경로를 담습니다. 메시가 어떤 재질을 쓰는지(material:binding)가 대표적인 예입니다.  
  
기억 팁: 재질 연결 = rel.  
  
다시 볼 곳: 레슨 「어트리뷰트와 릴레이션십」 3단계 '릴레이션십: 다른 대상을 가리키는 경로'

</details>

### Q-D1-124 · 1.2 · Beginner · 이해 · doc-verified

In the USDA line 'float3 sss:offset = (0, 0.1, 0)', what kind of property is sss:offset?

> USDA 줄 'float3 sss:offset = (0, 0.1, 0)'에서 sss:offset은 어떤 프로퍼티입니까?

- **A.** Layer metadata for the file / 파일의 레이어 메타데이터
  - [오답 · 함정: 메타데이터 혼동] 레이어 메타데이터는 파일 맨 위 괄호에 적습니다. 이 줄은 프림의 프로퍼티입니다.
- **B.** A relationship with three targets / 타깃이 세 개인 릴레이션십
  - [오답 · 함정: 괄호 = 타깃] 괄호 안 숫자는 값입니다. 릴레이션십은 rel로 시작하고 <경로>를 담습니다.
- **C.** A child prim named sss / sss라는 자식 프림
  - [오답 · 함정: 네임스페이스 = 프림] sss:는 이름 앞에 붙인 네임스페이스일 뿐입니다. 프림이 아닙니다.
- **D.** An attribute of type float3 / float3 타입 어트리뷰트 ✅
  - [정답] 줄이 float3 같은 값 타입 이름으로 시작하므로 어트리뷰트입니다. 릴레이션십이면 rel로 시작합니다.

<details><summary>종합 해설</summary>

정답: D. 값 타입 이름으로 시작하면 어트리뷰트입니다.  
  
왜 그런가요?  
USDA에서 릴레이션십은 rel로, 어트리뷰트는 double·float3 같은 값 타입 이름으로 선언합니다. 줄 맨 앞 단어로 바로 구분할 수 있습니다.  
  
기억 팁: 타입 이름 = 어트리뷰트, rel = 릴레이션십.  
  
다시 볼 곳: 레슨 「어트리뷰트와 릴레이션십」 1단계 '어트리뷰트: 타입이 정해진 값', 6단계 'USDA에서 알아보기'

</details>

### Q-D1-125 · 1.2 · Beginner · 기억 · doc-verified

Which value type is used for an array of 3D point positions, such as mesh vertices?

> 메시 정점처럼 3차원 점 위치의 배열에 쓰는 값 타입은 무엇입니까?

- **A.** point3f[] ✅
  - [정답] point3f[]는 3차원 점의 배열 타입으로, 메시 정점 위치에 씁니다.
- **B.** color3f[]
  - [오답 · 함정: 색 배열과 혼동] color3f[]는 RGB 색의 배열입니다. 점 위치를 담는 타입이 아닙니다.
- **C.** token[]
  - [오답 · 함정: 이름 배열] token[]은 이름 값들의 배열입니다. 좌표를 담지 않습니다.
- **D.** asset[]
  - [오답 · 함정: 파일 경로 배열] asset[]은 파일 경로들의 배열입니다. 정점 좌표와 관계없습니다.

<details><summary>종합 해설</summary>

정답: A. 점 배열은 point3f[]입니다.  
  
왜 그런가요?  
어트리뷰트에는 double·float3·color3f·token·string·asset 같은 스칼라 타입과 point3f[] 같은 배열 타입이 있습니다.  
  
기억 팁: [] = 배열.  
  
다시 볼 곳: 레슨 「어트리뷰트와 릴레이션십」 1단계 '어트리뷰트: 타입이 정해진 값'

</details>

### Q-D1-126 · 1.2 · Beginner · 이해 · doc-verified

Is the rotation limit of a robot joint, in degrees, stored in a relationship or an attribute?

> 로봇 조인트의 회전 한계(도 단위)는 릴레이션십과 어트리뷰트 중 어디에 저장합니까?

- **A.** Either; USD treats them the same way / 아무 쪽이나. USD는 둘을 같게 다룬다
  - [오답 · 함정: 같은 취급] 둘은 역할이 다릅니다. 값은 어트리뷰트, 대상은 릴레이션십입니다.
- **B.** A relationship, because joints use relationships / 릴레이션십. 조인트는 릴레이션십을 쓰므로
  - [오답 · 함정: 조인트 = 모두 rel] 조인트는 링크 연결에만 릴레이션십을 씁니다. 숫자 값은 어트리뷰트입니다.
- **C.** An attribute, because it is a number / 어트리뷰트. 숫자 값이므로 ✅
  - [정답] 회전 한계 같은 숫자는 어트리뷰트에 담고, 연결할 링크는 릴레이션십으로 가리킵니다.
- **D.** Neither; limits go in the layer name / 둘 다 아님. 한계는 레이어 이름에 둔다
  - [오답 · 함정: 레이어 이름] 레이어 이름은 파일을 구분할 뿐, 조인트의 프로퍼티 값을 담지 않습니다.

<details><summary>종합 해설</summary>

정답: C. 숫자 값은 어트리뷰트, 링크 연결은 릴레이션십입니다.  
  
왜 그런가요?  
조인트는 별도 프림이며 body0/body1 릴레이션십으로 두 링크를 연결하고, 회전 한계 같은 숫자는 어트리뷰트에 담습니다.  
  
기억 팁: 숫자 = 어트리뷰트.  
  
다시 볼 곳: 레슨 「어트리뷰트와 릴레이션십」 7단계 '로보틱스 예: 조인트'

</details>

### Q-D1-127 · 1.2 · Beginner · 기억 · doc-verified

What is the target of a relationship?

> 릴레이션십의 타깃(target)은 무엇입니까?

- **A.** The file that defines the relationship / 릴레이션십을 정의한 파일
  - [오답 · 함정: 파일과 혼동] 타깃은 장면 안의 경로입니다. 디스크의 파일이 아닙니다.
- **B.** The numeric value that it stores / 릴레이션십에 저장된 숫자 값
  - [오답 · 함정: 값과 혼동] 릴레이션십은 숫자 값을 담지 않습니다. 값은 어트리뷰트가 담습니다.
- **C.** The path of what it points to / 가리키는 대상의 경로 ✅
  - [정답] 릴레이션십은 다른 프림이나 프로퍼티를 가리키는 경로(타깃)를 담습니다. 화살표의 끝이 타깃입니다.
- **D.** The time when the relationship changes / 릴레이션십이 바뀌는 시간
  - [오답 · 함정: 시간과 혼동] 릴레이션십은 시간에 따라 바뀌지 않습니다. 타깃은 경로입니다.

<details><summary>종합 해설</summary>

정답: C. 타깃 = 가리키는 경로입니다.  
  
왜 그런가요?  
릴레이션십은 다른 프림이나 프로퍼티를 가리키는 경로(target)를 담습니다. 하나의 릴레이션십이 여러 타깃을 가질 수도 있습니다.  
  
기억 팁: 타깃 = 화살표 끝.  
  
다시 볼 곳: 레슨 「어트리뷰트와 릴레이션십」 3단계 '릴레이션십: 다른 대상을 가리키는 경로'

</details>

### Q-D1-128 · 1.2 · Intermediate · 적용 · doc-verified

A schema-less tool reads 'uniform' on a custom attribute you authored and refuses to store time samples on it. Is the tool right?

> 스키마를 모르는 도구가 내가 만든 커스텀 어트리뷰트의 'uniform' 표시를 보고 타임 샘플 저장을 거부합니다. 도구가 맞습니까?

- **A.** No; uniform only means every prim shares one value / 아니다. uniform은 모든 프림이 같은 값이라는 뜻이다
  - [오답 · 함정: 모두 같은 값] uniform은 프림끼리 같은 값이라는 뜻이 아닙니다. 시간 변화가 없다는 뜻입니다.
- **B.** Yes; uniform means the value must not vary in time / 맞다. uniform은 시간에 따라 변하지 않는 값이다 ✅
  - [정답] uniform 변형성은 시간에 따라 변하지 않는 값을 뜻하므로, 샘플을 적지 않는 것이 의도에 맞습니다.
- **C.** No; uniform is ignored by all USD tools / 아니다. uniform은 모든 도구가 무시한다
  - [오답 · 함정: 무시되는 표시] uniform은 어트리뷰트의 변형성 정보로, 시간 변화가 없음을 나타냅니다.
- **D.** Yes; uniform attributes cannot store any value / 맞다. uniform 어트리뷰트는 값을 저장할 수 없다
  - [오답 · 함정: 값 저장 불가] uniform 어트리뷰트도 값을 가집니다. 시간에 따라 바꾸지 않을 뿐입니다.

<details><summary>종합 해설</summary>

정답: B. uniform은 시간에 따라 변하지 않는 값입니다.  
  
왜 그런가요?  
어트리뷰트는 기본값과 타임 샘플을 가질 수 있지만, uniform으로 선언한 어트리뷰트는 시간에 따라 변하지 않는 값을 뜻합니다.  
  
기억 팁: uniform = 시간 고정.  
  
다시 볼 곳: 레슨 「어트리뷰트와 릴레이션십」 2단계 '어트리뷰트는 시간에 따라 변할 수 있다'

</details>

### Q-D1-129 · 1.2 · Intermediate · 분석 · doc-verified

A reviewer suggests replacing every material:binding relationship with a string attribute 'so it is easier to edit'. What is the main risk?

> 리뷰어가 '편집하기 쉽도록' 모든 material:binding 릴레이션십을 문자열 어트리뷰트로 바꾸자고 제안합니다. 가장 큰 위험은 무엇입니까?

- **A.** Paths stop being remapped under references / 레퍼런스할 때 경로가 다시 매핑되지 않는다 ✅
  - [정답] 문자열은 단순한 글자라, 에셋을 다른 위치로 레퍼런스하면 재질 경로가 옛 위치를 가리킵니다.
- **B.** String attributes cannot be saved in .usda / 문자열 어트리뷰트는 .usda에 저장할 수 없다
  - [오답 · 함정: 저장 불가] 문자열 어트리뷰트도 .usda에 저장됩니다. 문제는 경로 의미가 유지되지 않는 것입니다.
- **C.** Strings make every layer file much larger / 문자열 때문에 파일이 훨씬 커진다
  - [오답 · 함정: 파일 크기] 크기 차이는 크지 않습니다. 핵심 위험은 경로가 따라가지 않는 것입니다.
- **D.** Renderers cannot read string values at all / 렌더러는 문자열 값을 아예 읽지 못한다
  - [오답 · 함정: 읽기 불가] 읽을 수는 있지만, 재질 연결로 인식되지 않고 경로도 맞춰지지 않습니다.

<details><summary>종합 해설</summary>

정답: A. 문자열로 바꾸면 경로 리매핑을 잃습니다.  
  
왜 그런가요?  
릴레이션십의 타깃 경로는 컴포지션에서 의미가 유지되어 레퍼런스 위치에 맞게 바뀝니다. 문자열에 적은 경로는 단순한 글자라 이 혜택이 없습니다.  
  
기억 팁: 경로는 rel로 지켜진다.  
  
다시 볼 곳: 레슨 「어트리뷰트와 릴레이션십」 5단계 '왜 문자열 대신 릴레이션십을 쓸까'

</details>

### Q-D1-130 · 1.2 · Intermediate · 적용 · doc-verified

A gripper must store its maximum carrying load in kilograms for a custom tool. Which declaration fits best?

> 커스텀 도구를 위해 그리퍼의 최대 적재 하중을 킬로그램으로 저장해야 합니다. 가장 알맞은 선언은 무엇입니까?

- **A.** rel sss:maxLoadKg = </Kg/5>
  - [오답 · 함정: 숫자를 rel로] 릴레이션십은 경로를 담습니다. 숫자 값을 가리키게 만들 수 없습니다.
- **B.** double sss:maxLoadKg = 5 ✅
  - [정답] 킬로그램 값은 타입이 있는 숫자이므로 double 어트리뷰트에 담고, 이름에 네임스페이스를 붙입니다.
- **C.** asset sss:maxLoadKg = @5kg@
  - [오답 · 함정: asset 오용] asset은 파일 경로용 타입입니다. 숫자 값을 담지 않습니다.
- **D.** token sss:maxLoadKg = "five"
  - [오답 · 함정: 숫자를 이름으로] 숫자를 이름 값으로 적으면 계산·비교에 쓸 수 없습니다.

<details><summary>종합 해설</summary>

정답: B. 숫자 값은 double 어트리뷰트에 담습니다.  
  
왜 그런가요?  
어트리뷰트는 타입이 정해진 값을 담습니다. 질량·하중 같은 실수 값은 double, 파일 경로는 asset, 정해진 이름은 token을 씁니다.  
  
기억 팁: 숫자 = double.  
  
다시 볼 곳: 레슨 「어트리뷰트와 릴레이션십」 1단계 '어트리뷰트: 타입이 정해진 값'

</details>

### Q-D1-131 · 1.2 · Intermediate · 분석 · doc-verified

A camera rig asset aims at </Rig/Target>. The rig is referenced twice, at /Cell/RigA and /Cell/RigB. Where does each instance aim?

> 카메라 리그 에셋이 </Rig/Target>을 겨눕니다. 이 리그를 /Cell/RigA와 /Cell/RigB에 두 번 레퍼런스합니다. 각 리그는 어디를 겨눕니까?

- **A.** Each at the Target under its own rig / 각자 자기 리그 아래의 Target ✅
  - [정답] 에셋 안쪽을 가리키던 타깃은 레퍼런스된 각 위치에 맞게 다시 매핑되어, 리그마다 자기 Target을 겨눕니다.
- **B.** Both at /Rig/Target, the original asset path / 둘 다 원래 에셋 경로 /Rig/Target
  - [오답 · 함정: 경로 고정] 릴레이션십 타깃은 레퍼런스 위치에 맞게 바뀝니다. 원래 경로에 남지 않습니다.
- **C.** Both at /Cell/RigA/Target, the first copy / 둘 다 첫 번째 복사본 /Cell/RigA/Target
  - [오답 · 함정: 첫 복사본 공유] 레퍼런스마다 따로 다시 매핑됩니다. 첫 번째를 공유하지 않습니다.
- **D.** Neither; repeated references drop targets / 둘 다 없음. 반복 레퍼런스는 타깃을 버린다
  - [오답 · 함정: 타깃 손실] 여러 번 레퍼런스해도 안쪽 타깃은 각각 유지됩니다.

<details><summary>종합 해설</summary>

정답: A. 각 레퍼런스 위치에 맞게 따로 다시 매핑됩니다.  
  
왜 그런가요?  
릴레이션십 타깃은 컴포지션에서 의미가 유지됩니다. 에셋 안을 가리키는 타깃은 레퍼런스된 위치마다 그 아래 경로로 바뀝니다.  
  
기억 팁: 복사본마다 자기 화살표.  
  
다시 볼 곳: 레슨 「어트리뷰트와 릴레이션십」 5단계 '왜 문자열 대신 릴레이션십을 쓸까'

</details>

### Q-D1-132 · 1.2 · Intermediate · 이해 · doc-verified

Why can a relationship not express 'point at A until frame 50, then at B'?

> 릴레이션십으로 '50프레임까지는 A, 그 뒤에는 B를 가리킨다'를 표현할 수 없는 이유는 무엇입니까?

- **A.** A relationship can hold only one target / 릴레이션십은 타깃을 하나만 가진다
  - [오답 · 함정: 타깃 하나] 릴레이션십은 여러 타깃을 가질 수 있습니다. 문제는 시간 변화입니다.
- **B.** Relationships cannot hold time samples / 릴레이션십은 타임 샘플을 가질 수 없다 ✅
  - [정답] 릴레이션십은 시간에 따라 바뀌지 않습니다. 그래서 시간별로 다른 대상을 가리킬 수 없습니다.
- **C.** Frame numbers must be stored as tokens / 프레임 번호는 token으로 저장해야 한다
  - [오답 · 함정: token 필요] 타입 문제가 아닙니다. 릴레이션십 자체가 시간 변화를 지원하지 않습니다.
- **D.** Targets must be outside the asset / 타깃은 에셋 밖에 있어야 한다
  - [오답 · 함정: 범위 조건] 타깃 위치와 관계없이 릴레이션십은 시간에 따라 바뀌지 않습니다.

<details><summary>종합 해설</summary>

정답: B. 릴레이션십은 시간에 따라 바뀌지 않기 때문입니다.  
  
왜 그런가요?  
릴레이션십은 타임 샘플을 가질 수 없습니다. 시간에 따른 전환이 필요하면 두 타깃을 두고 어느 쪽을 쓸지를 타임 샘플 어트리뷰트로 표현합니다.  
  
기억 팁: 화살표는 시간 고정.  
  
다시 볼 곳: 레슨 「어트리뷰트와 릴레이션십」 4단계 '릴레이션십은 타임 샘플을 가질 수 없다'

</details>

### Q-D1-133 · 1.2 · Advanced · 분석 · 심화 · code-verified

What does this code print?

> 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
stage = Usd.Stage.CreateInMemory()
prim = stage.DefinePrim("/Rig")
fov = prim.CreateAttribute("fov", Sdf.ValueTypeNames.Float)
fov.Set(40.0, 0)
fov.Set(60.0, 24)
aim = prim.CreateRelationship("aim")
aim.AddTarget("/Cell/Robot")
print(fov.ValueMightBeTimeVarying(), hasattr(aim, "GetTimeSamples"))
```

- **A.** False True
  - [오답 · 함정: 역할 뒤바뀜] 거꾸로입니다. 샘플은 어트리뷰트만 가질 수 있습니다.
- **B.** True True
  - [오답 · 함정: 둘 다 시간 변화] 릴레이션십은 타임 샘플을 가질 수 없습니다. 시간에 따라 변하지 않습니다.
- **C.** False False
  - [오답 · 함정: 샘플 인식 실패] 어트리뷰트에 샘플 두 개를 적었으므로 시간에 따라 변할 수 있습니다.
- **D.** True False ✅
  - [정답] 어트리뷰트는 타임 샘플을 가질 수 있어 샘플이 있으면 True입니다. 릴레이션십은 타깃만 가지며 시간에 따라 변하지 않습니다.

<details><summary>종합 해설</summary>

정답: D. 어트리뷰트만 시간에 따라 변할 수 있습니다.  
  
왜 그런가요?  
어트리뷰트는 기본값과 타임 샘플을 가질 수 있어 애니메이션이 가능합니다. 릴레이션십은 대상 경로만 담고 타임 샘플을 가질 수 없습니다.  
  
기억 팁: 샘플은 어트리뷰트 전용.  
  
다시 볼 곳: 레슨 「어트리뷰트와 릴레이션십」 2단계 '어트리뷰트는 시간에 따라 변할 수 있다', 4단계 '릴레이션십은 타임 샘플을 가질 수 없다'

</details>

### Q-D1-134 · 1.2 · Advanced · 분석 · doc-verified

A robot asset rooted at /Bot binds its tires to /Bot/Looks/Rubber and its logo to /Brand/Looks/Logo. After several scene teams reference it, the logo is missing in some scenes only. What explains the pattern?

> /Bot을 루트로 하는 로봇 에셋이 타이어를 /Bot/Looks/Rubber에, 로고를 /Brand/Looks/Logo에 바인딩합니다. 여러 씬 팀이 레퍼런스한 뒤 일부 씬에서만 로고가 사라집니다. 이 현상을 설명하는 것은 무엇입니까?

- **A.** Relationships work only in binary .usdc scenes / 릴레이션십은 바이너리 .usdc 씬에서만 동작한다
  - [오답 · 함정: 포맷 탓] 릴레이션십은 .usda든 .usdc든 포맷과 관계없이 똑같이 동작합니다.
- **B.** The tire binding overwrote the logo binding / 타이어 바인딩이 로고 바인딩을 덮어썼다
  - [오답 · 함정: 바인딩 충돌] 두 바인딩은 서로 다른 프림의 릴레이션십입니다. 서로 덮어쓰지 않습니다.
- **C.** Some scenes loaded an older USD version / 일부 씬이 옛 USD 버전을 로드했다
  - [오답 · 함정: 버전 탓] 버전과 관계없이, 범위 밖 타깃은 그 경로가 있는 씬에서만 유효합니다.
- **D.** Only scenes containing /Brand/Looks/Logo find it / /Brand/Looks/Logo가 있는 씬만 찾는다 ✅
  - [정답] 로고 타깃은 레퍼런스 범위(/Bot) 밖이라 다시 매핑되지 않습니다. 그 경로가 있는 씬에서만 연결됩니다.

<details><summary>종합 해설</summary>

정답: D. 범위 밖 타깃은 그 경로가 있는 씬에서만 유효합니다.  
  
왜 그런가요?  
레퍼런스하면 에셋 안을 가리키는 타깃은 새 위치로 다시 매핑되지만, 레퍼런스된 서브트리 밖을 가리키는 타깃은 그대로 남아 새 장면에 그 경로가 없으면 끊어집니다.  
  
기억 팁: 바깥 화살표는 씬마다 운에 맡긴다.  
  
다시 볼 곳: 레슨 「어트리뷰트와 릴레이션십」 5단계 '왜 문자열 대신 릴레이션십을 쓸까'

</details>

### Q-D1-135 · 1.2 · Advanced · 분석 · doc-verified

A team needs a sensor that switches its reference frame from the robot base to the gripper at frame 120. Which design is correct and keeps paths valid under references?

> 센서의 기준 좌표계를 120프레임에 로봇 베이스에서 그리퍼로 바꿔야 합니다. 맞으면서 레퍼런스 후에도 경로가 유효하게 유지되는 설계는 무엇입니까?

- **A.** A relationship whose targets are time-sampled / 타깃에 타임 샘플을 단 릴레이션십
  - [오답 · 함정: 릴레이션십 샘플] 릴레이션십은 타임 샘플을 가질 수 없어 타깃을 시간에 따라 바꿀 수 없습니다.
- **B.** A time-sampled string holding the active path / 활성 경로를 담은 샘플 문자열
  - [오답 · 함정: 문자열 샘플] 시간 전환은 되지만 문자열 경로는 레퍼런스 시 다시 매핑되지 않습니다.
- **C.** rel to both frames plus a time-sampled index / 두 좌표계를 가리키는 rel + 샘플 인덱스 ✅
  - [정답] 릴레이션십은 두 타깃을 담고(리매핑 유지), 시간에 따라 바뀌는 선택은 타임 샘플 어트리뷰트가 맡습니다.
- **D.** Two sensors, deleting one at frame 120 / 센서 두 개를 두고 120프레임에 하나를 삭제
  - [오답 · 함정: 프림 삭제] 프림은 시간에 따라 생기거나 지워지지 않습니다. 삭제는 모든 시간에 적용됩니다.

<details><summary>종합 해설</summary>

정답: C. 타깃은 rel로, 시간 선택은 샘플 어트리뷰트로 나눕니다.  
  
왜 그런가요?  
릴레이션십은 타임 샘플을 가질 수 없지만 타깃 경로의 의미가 컴포지션에서 유지됩니다. 그래서 두 타깃을 릴레이션십에 두고, 어느 쪽을 쓸지를 타임 샘플 어트리뷰트로 표현하는 설계가 맞습니다.  
  
기억 팁: 경로는 rel, 시간은 어트리뷰트.  
  
다시 볼 곳: 레슨 「어트리뷰트와 릴레이션십」 4단계 '릴레이션십은 타임 샘플을 가질 수 없다', 5단계 '왜 문자열 대신 릴레이션십을 쓸까'

</details>

### Q-D1-136 · 1.3 · Beginner · 기억 · doc-verified

Which USD format is human-readable text that you can open in any text editor?

> 아무 텍스트 편집기에서나 열어 읽을 수 있는 USD 포맷은 무엇입니까?

- **A.** .usdz
  - [오답 · 함정: 패키지와 혼동] .usdz는 여러 파일을 묶은 패키지입니다. 텍스트 파일이 아닙니다.
- **B.** .usdc
  - [오답 · 함정: 바이너리와 혼동] .usdc는 Crate 바이너리 포맷이라 편집기로 읽기 어렵습니다.
- **C.** .usda ✅
  - [정답] .usda는 사람이 읽을 수 있는 텍스트 인코딩입니다. 학습·디버깅·diff 리뷰에 알맞습니다.
- **D.** .abc
  - [오답 · 함정: 다른 포맷] .abc는 USD 포맷이 아니라 다른 캐시 포맷의 확장자입니다.

<details><summary>종합 해설</summary>

정답: C. 텍스트로 읽히는 포맷은 .usda입니다.  
  
왜 그런가요?  
.usda는 사람이 읽을 수 있는 텍스트이고, .usdc는 빠르고 작은 바이너리, .usd는 둘 중 무엇이든 될 수 있는 범용 확장자, .usdz는 전달용 패키지입니다.  
  
기억 팁: a = ASCII(읽는 글).  
  
다시 볼 곳: 레슨 「USD 파일 포맷: usda, usdc, usd, usdz」 1단계 '.usda: 사람이 읽는 텍스트'

</details>

### Q-D1-137 · 1.3 · Beginner · 기억 · doc-verified

What is the name of the binary encoding used by .usdc files?

> .usdc 파일이 쓰는 바이너리 인코딩의 이름은 무엇입니까?

- **A.** Zip
  - [오답 · 함정: 패키지와 혼동] zip은 .usdz 패키지의 묶음 방식과 관련됩니다. .usdc가 아닙니다.
- **B.** Hydra
  - [오답 · 함정: 렌더 구조와 혼동] Hydra는 렌더링 아키텍처 이름입니다. 파일 인코딩이 아닙니다.
- **C.** Alembic
  - [오답 · 함정: 다른 포맷] Alembic은 별도의 캐시 포맷입니다. .usdc의 인코딩 이름이 아닙니다.
- **D.** Crate ✅
  - [정답] .usdc는 'Crate'라고 불리는 바이너리 포맷으로, 용량이 작고 로딩이 빠릅니다.

<details><summary>종합 해설</summary>

정답: D. .usdc의 바이너리 포맷 이름은 Crate입니다.  
  
왜 그런가요?  
.usdc는 Crate 바이너리 포맷입니다. 대용량 지오메트리나 캐시에 알맞고, 사람이 직접 읽기는 어렵습니다.  
  
기억 팁: c = Crate(바이너리).  
  
다시 볼 곳: 레슨 「USD 파일 포맷: usda, usdc, usd, usdz」 2단계 '.usdc: 빠르고 작은 바이너리'

</details>

### Q-D1-138 · 1.3 · Beginner · 이해 · doc-verified

A file is named robot.usd. What can you say about its encoding from the name alone?

> 파일 이름이 robot.usd입니다. 이름만 보고 인코딩에 대해 말할 수 있는 것은 무엇입니까?

- **A.** It may be text or binary / 텍스트·바이너리 모두 가능하다 ✅
  - [정답] .usd는 범용 확장자라 내용을 보고 인코딩을 판단합니다. 이름만으로는 알 수 없습니다.
- **B.** It is always a text file / 항상 텍스트 파일만 될 수 있다
  - [오답 · 함정: .usd = 텍스트] .usd가 항상 텍스트라는 것은 흔한 오해입니다. 바이너리일 수도 있습니다.
- **C.** It is always a binary file / 항상 바이너리 파일만 될 수 있다
  - [오답 · 함정: .usd = 바이너리] 바이너리일 수도 있지만 항상 그렇지는 않습니다.
- **D.** It is a zipped package file / 여러 파일을 묶은 zip 패키지다
  - [오답 · 함정: .usd = 패키지] 패키지는 .usdz입니다. .usd는 단일 레이어 파일입니다.

<details><summary>종합 해설</summary>

정답: A. .usd는 텍스트·바이너리 어느 쪽도 될 수 있습니다.  
  
왜 그런가요?  
.usd는 텍스트일 수도, 바이너리일 수도 있는 범용 확장자입니다. 파일 내용을 보고 인코딩을 판단합니다.  
  
기억 팁: .usd = 겉표지만 같은 책.  
  
다시 볼 곳: 레슨 「USD 파일 포맷: usda, usdc, usd, usdz」 3단계 '.usd: 내용을 보고 판단하는 범용 확장자'

</details>

### Q-D1-139 · 1.3 · Beginner · 이해 · doc-verified

Is a .usdz file a smaller, compressed version of a .usdc file?

> .usdz 파일은 .usdc 파일을 더 작게 압축한 것입니까?

- **A.** Yes; it is the most compressed USD form / 그렇다. 가장 많이 압축된 USD 형태다
  - [오답 · 함정: usdz = 압축] USDZ를 USDC의 압축판으로 보는 것은 흔한 오해입니다. 압축하지 않습니다.
- **B.** No; it bundles files without compressing / 아니다. 압축 없이 파일을 묶은 패키지다 ✅
  - [정답] .usdz는 압축하지 않은 아카이브로, 레이어와 텍스처를 하나로 묶은 전달용 패키지입니다.
- **C.** Yes, but only for meshes over 1 GB / 그렇다. 1GB가 넘는 메시에서만
  - [오답 · 함정: 크기 조건] 크기와 관계없이 .usdz는 압축하지 않은 묶음입니다.
- **D.** No; it is a text form of .usdc / 아니다. .usdc의 텍스트 형태다
  - [오답 · 함정: 텍스트 형태] 텍스트 형태는 .usda입니다. .usdz는 패키지입니다.

<details><summary>종합 해설</summary>

정답: B. .usdz는 압축이 아니라 묶음입니다.  
  
왜 그런가요?  
.usdz는 여러 레이어와 텍스처를 하나로 묶은, 압축하지 않은(zip stored) 아카이브입니다. 데이터를 바로 읽을 수 있도록 정렬되어 있습니다.  
  
기억 팁: usdz = 배달 상자, 압축 아님.  
  
다시 볼 곳: 레슨 「USD 파일 포맷: usda, usdc, usd, usdz」 4단계 '.usdz: 배달 상자, 작업 파일이 아니다'

</details>

### Q-D1-140 · 1.3 · Beginner · 적용 · doc-verified

A team reviews small layout overrides in pull requests and wants readable line-by-line diffs. Which format should those layers use?

> 팀이 작은 레이아웃 오버라이드를 풀 리퀘스트로 리뷰하며 줄 단위로 읽을 수 있는 diff를 원합니다. 그 레이어들은 어떤 포맷이어야 합니까?

- **A.** .usdz
  - [오답 · 함정: 패키지 리뷰] 패키지는 전달용이라 편집·리뷰용 레이어로 쓰지 않습니다.
- **B.** .usdc
  - [오답 · 함정: 바이너리 리뷰] 바이너리라 diff로 읽기 어렵습니다. 큰 메시에 알맞은 포맷입니다.
- **C.** .usda ✅
  - [정답] .usda는 사람이 읽는 텍스트라 줄 단위 비교와 코드 리뷰에 알맞습니다.
- **D.** .png
  - [오답 · 함정: 이미지] 이미지 파일은 장면 레이어가 아닙니다. 레이아웃 오버라이드를 담을 수 없습니다.

<details><summary>종합 해설</summary>

정답: C. 줄 단위 리뷰는 .usda가 좋습니다.  
  
왜 그런가요?  
.usda는 학습, 디버깅, 코드 리뷰(diff), 작은 레이아웃·오버라이드 레이어에 적합합니다. 대신 대용량 메시에는 크고 느립니다.  
  
기억 팁: 리뷰 = 텍스트.  
  
다시 볼 곳: 레슨 「USD 파일 포맷: usda, usdc, usd, usdz」 1단계 '.usda: 사람이 읽는 텍스트'

</details>

### Q-D1-141 · 1.3 · Beginner · 적용 · doc-verified

A factory scan produces a 3 GB point cloud that must load quickly. Which format suits that layer?

> 공장 스캔으로 3GB 포인트 클라우드가 나왔고 빨리 로드되어야 합니다. 그 레이어에 알맞은 포맷은 무엇입니까?

- **A.** .txt
  - [오답 · 함정: 일반 텍스트] 일반 텍스트 파일은 USD 레이어가 아닙니다. 스테이지에 장면으로 불러올 수 없습니다.
- **B.** .usda
  - [오답 · 함정: 텍스트로 대용량] 텍스트는 대용량 데이터에서 파일이 크고 읽기가 느립니다. 3GB 데이터에는 맞지 않습니다.
- **C.** .usdz
  - [오답 · 함정: 패키지로 작업] 패키지는 전달용입니다. 작업 레이어로 쓰지 않습니다.
- **D.** .usdc ✅
  - [정답] .usdc는 용량이 작고 로딩이 빠른 바이너리라 대용량 지오메트리에 알맞습니다.

<details><summary>종합 해설</summary>

정답: D. 대용량·빠른 로딩은 .usdc입니다.  
  
왜 그런가요?  
.usdc는 Crate 바이너리 포맷으로 용량이 작고 로딩이 빨라 대용량 지오메트리나 캐시에 적합합니다.  
  
기억 팁: 크면 바이너리.  
  
다시 볼 곳: 레슨 「USD 파일 포맷: usda, usdc, usd, usdz」 2단계 '.usdc: 빠르고 작은 바이너리'

</details>

### Q-D1-142 · 1.3 · Intermediate · 적용 · doc-verified

Fifty shots reference props.usd. The asset team switches its contents from text to binary to save space but keeps the name. What must the shots change?

> 샷 50개가 props.usd를 레퍼런스합니다. 에셋 팀이 공간을 아끼려고 내용을 텍스트에서 바이너리로 바꾸고 이름은 유지합니다. 샷들은 무엇을 바꿔야 합니까?

- **A.** Nothing; the reference path still works / 없다. 레퍼런스 경로가 그대로 통한다 ✅
  - [정답] .usd는 내용을 보고 인코딩을 판단하므로, 확장자를 유지하면 참조하는 파일의 경로를 고칠 필요가 없습니다.
- **B.** Every path must change to props.usdc / 모든 경로를 props.usdc로 바꿔야 한다
  - [오답 · 함정: 확장자 변경 필요] 이름이 그대로 .usd라 경로를 바꿀 필요가 없습니다.
- **C.** Each shot must be re-saved as binary too / 각 샷도 바이너리로 다시 저장해야 한다
  - [오답 · 함정: 샷도 변환] 참조하는 쪽과 참조되는 쪽의 인코딩은 서로 맞출 필요가 없습니다.
- **D.** The shots must re-select every variant / 샷마다 배리언트를 모두 다시 골라야 한다
  - [오답 · 함정: 선택 초기화] 인코딩 변경은 배리언트 선택에 영향을 주지 않습니다.

<details><summary>종합 해설</summary>

정답: A. .usd 확장자 덕분에 경로를 고칠 필요가 없습니다.  
  
왜 그런가요?  
.usd는 텍스트·바이너리 어느 쪽도 될 수 있는 범용 확장자라, 내부 인코딩을 바꿔도 확장자를 유지할 수 있습니다. 그래서 이 파일을 참조하는 다른 파일의 경로를 고칠 필요가 없습니다.  
  
기억 팁: .usd = 속은 바뀌어도 주소는 그대로.  
  
다시 볼 곳: 레슨 「USD 파일 포맷: usda, usdc, usd, usdz」 3단계 '.usd: 내용을 보고 판단하는 범용 확장자'

</details>

### Q-D1-143 · 1.3 · Intermediate · 적용 · doc-verified

A customer needs one file containing a robot and all its textures to open on a tablet for review. Which format fits?

> 고객이 태블릿에서 리뷰할 수 있도록 로봇과 모든 텍스처를 담은 파일 하나가 필요합니다. 알맞은 포맷은 무엇입니까?

- **A.** .usdc
  - [오답 · 함정: 바이너리 전달] .usdc도 단일 레이어라 텍스처를 함께 담지 않습니다.
- **B.** .usda
  - [오답 · 함정: 텍스트 전달] .usda 하나에는 텍스처 파일이 들어가지 않습니다. 따로 보내야 합니다.
- **C.** .usdz ✅
  - [정답] .usdz는 레이어와 텍스처 같은 의존 파일을 한 파일로 묶은 전달용 패키지입니다.
- **D.** .usd
  - [오답 · 함정: 범용 확장자] .usd도 레이어 하나일 뿐, 의존 파일을 묶지 않습니다.

<details><summary>종합 해설</summary>

정답: C. 파일 하나로 묶어 보내려면 .usdz입니다.  
  
왜 그런가요?  
.usdz는 여러 레이어와 텍스처를 하나로 묶은 패키지라, 리뷰어나 고객에게 보내는 마지막 단계에 씁니다.  
  
기억 팁: 보낼 때 = usdz.  
  
다시 볼 곳: 레슨 「USD 파일 포맷: usda, usdc, usd, usdz」 4단계 '.usdz: 배달 상자, 작업 파일이 아니다', 5단계 '파이프라인에서는 레이어, 마지막에 USDZ'

</details>

### Q-D1-144 · 1.3 · Intermediate · 분석 · doc-verified

A partner asks you to send the robot as .usdz so their three departments can keep editing its layers in parallel. What should you recommend?

> 협력사가 세 부서가 레이어를 병렬로 계속 편집할 수 있도록 로봇을 .usdz로 보내 달라고 합니다. 무엇을 권해야 합니까?

- **A.** Send .usdz; it is the most efficient format / .usdz를 보낸다. 가장 효율적인 포맷이다
  - [오답 · 함정: usdz = 효율] USDZ는 효율 때문이 아니라 전달용으로 씁니다. 병렬 편집용이 아닙니다.
- **B.** Send editable .usd/.usdc layers instead / 편집 가능한 .usd/.usdc 레이어를 보낸다 ✅
  - [정답] 레이어로 나눠 편집하는 파이프라인에는 레이어 파일이 필요합니다. .usdz는 읽기 전용처럼 다루는 전달용입니다.
- **C.** Send one flattened .usda for all three / 세 부서 모두에 평탄화한 .usda 하나를 보낸다
  - [오답 · 함정: 평탄화] 평탄화하면 레이어 구분이 사라져 부서별 병렬 편집이 어려워집니다.
- **D.** Send .usdz and ask them to unzip and edit / .usdz를 보내고 풀어서 편집하라고 한다
  - [오답 · 함정: 풀어서 편집] 가능은 해도 원래 레이어 구조와 경로를 그대로 주는 편이 맞습니다.

<details><summary>종합 해설</summary>

정답: B. 병렬 편집에는 레이어 파일, 전달에는 .usdz입니다.  
  
왜 그런가요?  
여러 팀이 레이어로 나눠 편집하는 파이프라인에는 .usd/.usdc(또는 .usda) 레이어를 넘겨야 합니다. USDZ는 리뷰어나 고객에게 보내는 마지막 단계에 씁니다.  
  
기억 팁: 작업 중 = 레이어, 마지막 = usdz.  
  
다시 볼 곳: 레슨 「USD 파일 포맷: usda, usdc, usd, usdz」 4단계 '.usdz: 배달 상자, 작업 파일이 아니다', 5단계 '파이프라인에서는 레이어, 마지막에 USDZ'

</details>

### Q-D1-145 · 1.3 · Intermediate · 분석 · doc-verified

A shot has stronger lighting.usda (text) and weaker mesh.usdc (binary), both setting the same color. A colleague says the binary layer wins 'because Crate is lower level'. What is correct?

> 샷에 더 강한 lighting.usda(텍스트)와 더 약한 mesh.usdc(바이너리)가 있고 둘 다 같은 색을 정합니다. 동료가 'Crate가 더 저수준이라' 바이너리 레이어가 이긴다고 합니다. 맞는 것은 무엇입니까?

- **A.** Neither; mixed formats cause an error / 둘 다 아님. 포맷이 섞이면 스테이지 오류가 난다
  - [오답 · 함정: 포맷 혼합 오류] 텍스트와 바이너리 레이어는 한 스테이지에서 자유롭게 섞입니다.
- **B.** mesh.usdc wins, as the colleague says / 동료 말대로 바이너리 mesh.usdc가 이긴다
  - [오답 · 함정: 바이너리가 강함] 포맷은 강도와 관계없습니다. 더 강한 위치의 lighting.usda가 이깁니다.
- **C.** lighting.usda wins; format has no effect / lighting.usda가 이긴다. 포맷 무관 ✅
  - [정답] 강도는 레이어 스택 위치와 아크가 정합니다. 인코딩은 어떤 오피니언이 이기는지에 영향이 없습니다.
- **D.** The values are averaged across formats / 포맷이 다르면 두 레이어 값을 평균 낸다
  - [오답 · 함정: 평균] 오피니언은 평균 내지 않습니다. 가장 강한 오피니언 하나가 값이 됩니다.

<details><summary>종합 해설</summary>

정답: C. 포맷은 강도에 영향이 없습니다.  
  
왜 그런가요?  
.usda든 .usdc든 레이어가 담는 내용은 같습니다. 어떤 오피니언이 이기는지는 레이어 스택에서의 위치와 컴포지션 아크가 정합니다.  
  
기억 팁: 포맷 ≠ 강도.  
  
다시 볼 곳: 레슨 「USD 파일 포맷: usda, usdc, usd, usdz」 6단계 '포맷은 강도와 관계없다'

</details>

### Q-D1-146 · 1.3 · Intermediate · 적용 · doc-verified

You received a binary robot.usdc and want to read it as text to check a value. Which command converts it?

> 바이너리 robot.usdc를 받아 값을 확인하려고 텍스트로 읽고 싶습니다. 변환에 쓰는 명령은 무엇입니까?

- **A.** usdcat robot.usdc -o robot.usda ✅
  - [정답] usdcat은 USD 파일을 출력하거나 다른 포맷으로 변환하는 명령줄 도구입니다.
- **B.** usdzip robot.usdc -o robot.usda
  - [오답 · 함정: 패키지 도구] usdzip은 .usdz 패키지를 만드는 도구입니다. 텍스트로 바꾸지 않습니다.
- **C.** mv robot.usdc robot.usda
  - [오답 · 함정: 이름만 변경] 확장자만 바꾸면 내용은 여전히 바이너리라 텍스트로 읽히지 않습니다.
- **D.** usdview robot.usdc --text
  - [오답 · 함정: 뷰어] usdview는 장면을 보는 뷰어입니다. 포맷 변환 도구가 아닙니다.

<details><summary>종합 해설</summary>

정답: A. 포맷 변환은 usdcat으로 합니다.  
  
왜 그런가요?  
포맷 간 변환은 usdcat으로 합니다(예: usdcat robot.usdc -o robot.usda). 확장자만 바꾸면 내용이 바뀌지 않습니다.  
  
기억 팁: 변환 = usdcat.  
  
다시 볼 곳: 레슨 「USD 파일 포맷: usda, usdc, usd, usdz」 5단계 '파이프라인에서는 레이어, 마지막에 USDZ'

</details>

### Q-D1-147 · 1.3 · Intermediate · 이해 · doc-verified

Why is a .usdz package described as 'aligned' and stored without compression?

> .usdz 패키지가 압축 없이 '정렬되어' 저장된다고 설명하는 이유는 무엇입니까?

- **A.** To make it smaller than .usdc / .usdc보다 작게 만들려고
  - [오답 · 함정: 크기 목적] 압축하지 않으므로 크기를 줄이는 것이 목적이 아닙니다.
- **B.** So its data can be read directly / 데이터를 바로 읽을 수 있게 하려고 ✅
  - [정답] 압축하지 않고 정렬해 두면 풀지 않고도 안의 레이어와 텍스처를 바로 읽을 수 있습니다.
- **C.** So users can edit it in place / 사용자가 그 안을 바로 고칠 수 있게
  - [오답 · 함정: 직접 편집] .usdz는 그 안을 직접 고쳐 쓰는 형식이 아닙니다. 전달용입니다.
- **D.** To encrypt the textures inside / 안의 텍스처를 암호화하려고
  - [오답 · 함정: 암호화] 정렬·비압축은 암호화와 관계없습니다. 안의 데이터는 그대로 읽힙니다.

<details><summary>종합 해설</summary>

정답: B. 정렬·비압축은 바로 읽기 위한 것입니다.  
  
왜 그런가요?  
.usdz는 압축하지 않은(zip stored) 아카이브로, 데이터를 바로 읽을 수 있도록 정렬되어 있습니다. 패키지 안의 레이어를 열어 읽을 수는 있지만 직접 고쳐 쓰는 형식은 아닙니다.  
  
기억 팁: usdz = 풀지 않고 바로 읽는 상자.  
  
다시 볼 곳: 레슨 「USD 파일 포맷: usda, usdc, usd, usdz」 4단계 '.usdz: 배달 상자, 작업 파일이 아니다'

</details>

### Q-D1-148 · 1.3 · Advanced · 분석 · 심화 · code-verified

What does this code print?

> 다음 코드는 무엇을 출력합니까?

```python
import os, tempfile
from pxr import Usd, Sdf
d = tempfile.mkdtemp()
src = Usd.Stage.CreateInMemory()
src.DefinePrim("/Arm").CreateAttribute("reach", Sdf.ValueTypeNames.Double).Set(2.0)
for ext in ("usda", "usdc"):
    src.GetRootLayer().Export(os.path.join(d, "arm." + ext))
stages = [Usd.Stage.Open(os.path.join(d, "arm." + e)) for e in ("usda", "usdc")]
vals = [s.GetAttributeAtPath("/Arm.reach").Get() for s in stages]
print(*vals)
```

- **A.** None 2.0
  - [오답 · 함정: 텍스트 손실] 텍스트로 저장해도 값은 그대로 보존됩니다. .usda도 2.0을 돌려줍니다.
- **B.** 2.0 None
  - [오답 · 함정: 바이너리 손실] 바이너리로 저장해도 값은 그대로 보존됩니다. .usdc도 2.0을 돌려줍니다.
- **C.** 2.0 2.0 ✅
  - [정답] 같은 내용을 텍스트와 바이너리로 저장해도 담긴 값은 같습니다. 두 파일 모두 2.0을 돌려줍니다.
- **D.** 2.0 2.00001
  - [오답 · 함정: 정밀도 변화] 인코딩을 바꿔도 double 값이 달라지지 않습니다.

<details><summary>종합 해설</summary>

정답: C. 인코딩이 달라도 내용은 같습니다.  
  
왜 그런가요?  
.usda와 .usdc는 같은 내용을 텍스트와 바이너리로 저장하는 두 방식입니다. 담긴 값과 강도는 포맷과 관계없습니다.  
  
기억 팁: 같은 원고, 다른 제본.  
  
다시 볼 곳: 레슨 「USD 파일 포맷: usda, usdc, usd, usdz」 1단계 '.usda: 사람이 읽는 텍스트', 2단계 '.usdc: 빠르고 작은 바이너리', 6단계 '포맷은 강도와 관계없다'

</details>

### Q-D1-149 · 1.3 · Advanced · 분석 · doc-verified

A studio keeps all working layers as .usda 'for readability'. Opening the factory now takes minutes, mostly parsing huge mesh layers. Which change best fits the format guidance?

> 스튜디오가 '읽기 쉽게' 모든 작업 레이어를 .usda로 둡니다. 이제 공장을 여는 데 몇 분이 걸리고, 대부분 거대한 메시 레이어를 읽는 시간입니다. 포맷 지침에 가장 맞는 변경은 무엇입니까?

- **A.** Move the mesh layers to the session layer / 메시 레이어를 세션 레이어로 옮긴다
  - [오답 · 함정: 세션 레이어] 세션 레이어는 임시 편집용입니다. 파싱 속도와 관계없습니다.
- **B.** Package the whole factory as one .usdz / 공장 전체를 .usdz 하나로 묶는다
  - [오답 · 함정: usdz로 속도] .usdz는 전달용이고 압축도 아닙니다. 작업 중 로딩 문제를 풀지 않습니다.
- **C.** Rename the mesh files from .usda to .usd / 메시 파일 이름을 .usda에서 .usd로 바꾼다
  - [오답 · 함정: 이름만 변경] 이름만 바꾸면 내용은 여전히 텍스트라 느린 그대로입니다.
- **D.** Small overrides .usda, big meshes .usdc / 작은 오버라이드는 .usda, 큰 메시는 .usdc ✅
  - [정답] 텍스트는 리뷰가 필요한 작은 레이어에, 바이너리는 크고 빨라야 하는 지오메트리에 씁니다.

<details><summary>종합 해설</summary>

정답: D. 작은 레이어는 텍스트, 큰 지오메트리는 바이너리로 나눕니다.  
  
왜 그런가요?  
.usda는 학습·디버깅·리뷰와 작은 레이어에, .usdc는 용량이 작고 로딩이 빨라 대용량 지오메트리에 적합합니다. 용도에 맞게 섞어 쓰면 됩니다.  
  
기억 팁: 작으면 텍스트, 크면 바이너리.  
  
다시 볼 곳: 레슨 「USD 파일 포맷: usda, usdc, usd, usdz」 1단계 '.usda: 사람이 읽는 텍스트', 2단계 '.usdc: 빠르고 작은 바이너리'

</details>

### Q-D1-150 · 1.3 · Beginner · 기억 · doc-verified

Which USD file type is a package that bundles layers together with dependencies such as textures?

> 레이어와 텍스처 같은 의존 파일을 함께 묶는 패키지인 USD 파일 형식은 무엇입니까?

- **A.** .usd
  - [오답 · 함정: 범용 = 묶음] .usd는 텍스트나 바이너리 레이어 하나를 뜻합니다. 패키지가 아닙니다.
- **B.** .usdc
  - [오답 · 함정: 바이너리 = 묶음] .usdc는 레이어 하나를 바이너리로 저장한 것입니다. 텍스처를 함께 묶지 않습니다.
- **C.** .usda
  - [오답 · 함정: 텍스트 = 묶음] .usda는 레이어 하나를 텍스트로 저장한 것입니다. 의존 파일을 담지 않습니다.
- **D.** .usdz ✅
  - [정답] .usdz는 여러 레이어와 텍스처 같은 의존 파일을 하나로 묶는 패키지입니다. 전달용으로 씁니다.

<details><summary>종합 해설</summary>

정답: D. 레이어와 텍스처를 묶은 패키지는 .usdz입니다.  
  
왜 그런가요?  
.usdz는 레이어와 텍스처를 한 파일로 묶은 전달용 패키지입니다. .usda·.usdc·.usd는 모두 레이어 하나를 저장하는 형식입니다.  
  
기억 팁: z = 상자에 담아 지퍼를 닫는다.  
  
다시 볼 곳: 레슨 「USD 파일 포맷: usda, usdc, usd, usdz」 4단계 '.usdz: 배달 상자, 작업 파일이 아니다'

</details>

### Q-D1-151 · 1.3 · Beginner · 이해 · doc-verified

A learner opens a .usdc file in a text editor and sees unreadable characters. Why?

> 학습자가 .usdc 파일을 텍스트 편집기로 열었더니 읽을 수 없는 문자가 보입니다. 이유는 무엇입니까?

- **A.** It is a binary Crate file / 바이너리 파일이라서 ✅
  - [정답] .usdc는 Crate 바이너리 포맷이라 사람이 직접 읽기 어렵습니다. 파일이 깨진 것이 아닙니다.
- **B.** The file data is corrupted / 파일 데이터가 손상되어서
  - [오답 · 함정: 손상] 정상 .usdc도 편집기에서는 그렇게 보입니다. 바이너리이기 때문입니다.
- **C.** It is a zipped package / zip으로 묶은 패키지라서
  - [오답 · 함정: 패키지] zip으로 묶은 패키지는 .usdz입니다. .usdc는 단일 바이너리 레이어입니다.
- **D.** It was encrypted on save / 저장할 때 암호화되어서
  - [오답 · 함정: 암호화] .usdc는 암호화하지 않습니다. 단지 사람이 읽는 텍스트가 아닐 뿐입니다.

<details><summary>종합 해설</summary>

정답: A. .usdc는 바이너리라 편집기로 읽기 어렵습니다.  
  
왜 그런가요?  
.usdc는 'Crate'라 불리는 바이너리 포맷으로, 용량이 작고 로딩이 빠른 대신 사람이 직접 읽기는 어렵습니다. 읽어야 하면 usdcat으로 텍스트로 변환합니다.  
  
기억 팁: c = 기계가 읽는 압축 노트.  
  
다시 볼 곳: 레슨 「USD 파일 포맷: usda, usdc, usd, usdz」 2단계 '.usdc: 빠르고 작은 바이너리', 5단계 '파이프라인에서는 레이어, 마지막에 USDZ'

</details>

### Q-D1-152 · 1.3 · Beginner · 이해 · doc-verified

Can one stage combine a .usda layer and a .usdc layer at the same time?

> 한 스테이지가 .usda 레이어와 .usdc 레이어를 동시에 합칠 수 있습니까?

- **A.** No; all layers must share one format / 아니다. 모든 레이어가 같은 포맷이어야 한다
  - [오답 · 함정: 포맷 통일 필수] 포맷을 통일할 필요는 없습니다. 용도에 맞게 섞어 씁니다.
- **B.** Yes; formats mix freely in one stage / 그렇다. 한 스테이지에서 자유롭게 섞인다 ✅
  - [정답] 같은 내용을 텍스트나 바이너리로 저장할 뿐이라, 포맷이 다른 레이어도 한 스테이지에서 함께 합쳐집니다.
- **C.** Only after converting both to .usdz / 둘 다 .usdz로 바꾼 뒤에만 가능하다
  - [오답 · 함정: usdz 변환 필수] .usdz는 전달용 패키지입니다. 합치기 위해 변환할 필요가 없습니다.
- **D.** Only if the binary layer is the root / 바이너리 레이어가 루트일 때만 가능하다
  - [오답 · 함정: 루트 조건] 루트 레이어의 포맷과 관계없이 서로 다른 포맷을 섞을 수 있습니다.

<details><summary>종합 해설</summary>

정답: B. 포맷이 달라도 한 스테이지에서 합쳐집니다.  
  
왜 그런가요?  
.usda와 .usdc는 같은 내용을 담는 두 인코딩입니다. 그래서 작은 오버라이드는 텍스트, 큰 메시는 바이너리로 두고 한 스테이지에서 함께 씁니다.  
  
기억 팁: 제본이 달라도 같은 책장에 꽂힌다.  
  
다시 볼 곳: 레슨 「USD 파일 포맷: usda, usdc, usd, usdz」 1단계 '.usda: 사람이 읽는 텍스트', 2단계 '.usdc: 빠르고 작은 바이너리'

</details>

### Q-D1-153 · 1.3 · Beginner · 기억 · doc-verified

Which command-line tool prints a USD file or converts it to another format?

> USD 파일을 출력하거나 다른 포맷으로 변환하는 명령줄 도구는 무엇입니까?

- **A.** usdzip
  - [오답 · 함정: 패키지 도구] usdzip은 .usdz 패키지를 만드는 도구입니다. 텍스트로 출력하지 않습니다.
- **B.** usdview
  - [오답 · 함정: 뷰어] usdview는 장면을 화면에 보여 주는 뷰어입니다. 포맷 변환 도구가 아닙니다.
- **C.** usdcat ✅
  - [정답] usdcat은 USD 파일 내용을 출력하거나 .usdc를 .usda처럼 다른 포맷으로 변환합니다.
- **D.** usdedit
  - [오답 · 함정: 편집 도구] usdedit는 편집기로 파일을 여는 도구입니다. 포맷 변환은 usdcat이 맡습니다.

<details><summary>종합 해설</summary>

정답: C. 출력·변환 도구는 usdcat입니다.  
  
왜 그런가요?  
포맷 간 변환은 usdcat 도구로 합니다. 예를 들어 usdcat robot.usdc -o robot.usda는 바이너리를 텍스트로 바꿉니다.  
  
기억 팁: cat = 내용을 보여 준다.  
  
다시 볼 곳: 레슨 「USD 파일 포맷: usda, usdc, usd, usdz」 5단계 '파이프라인에서는 레이어, 마지막에 USDZ'

</details>

### Q-D1-154 · 1.3 · Beginner · 적용 · doc-verified

A trainee is learning USD syntax and wants to read every line of a small example scene. Which format should the example use?

> 교육생이 USD 문법을 배우며 작은 예제 장면의 모든 줄을 읽어 보려 합니다. 예제는 어떤 포맷이어야 합니까?

- **A.** .usda ✅
  - [정답] .usda는 사람이 읽는 텍스트라 학습과 디버깅에 알맞습니다. 작은 예제라 크기 문제도 없습니다.
- **B.** .usdc
  - [오답 · 함정: 빠른 로딩] .usdc는 바이너리라 줄 단위로 읽을 수 없습니다. 큰 데이터용입니다.
- **C.** .usdz
  - [오답 · 함정: 한 파일] .usdz는 전달용 패키지라 문법 학습에 쓰기 불편합니다.
- **D.** .zip
  - [오답 · 함정: 일반 압축] 일반 zip 파일은 USD 레이어가 아닙니다. 문법을 읽을 수 없습니다.

<details><summary>종합 해설</summary>

정답: A. 학습용 예제는 .usda입니다.  
  
왜 그런가요?  
.usda는 학습, 디버깅, 코드 리뷰와 작은 레이어에 적합합니다. 큰 메시라면 .usdc가 낫지만 작은 예제에서는 읽기 쉬운 텍스트가 이깁니다.  
  
기억 팁: 배울 땐 읽히는 글.  
  
다시 볼 곳: 레슨 「USD 파일 포맷: usda, usdc, usd, usdz」 1단계 '.usda: 사람이 읽는 텍스트'

</details>

### Q-D1-155 · 1.3 · Intermediate · 이해 · doc-verified

Why does the .usd extension let an asset team change a file's internal encoding without breaking other files?

> .usd 확장자를 쓰면 에셋 팀이 다른 파일을 깨뜨리지 않고 내부 인코딩을 바꿀 수 있는 이유는 무엇입니까?

- **A.** The .usd name forces text encoding / .usd 이름이 텍스트 인코딩을 강제해서
  - [오답 · 함정: .usd = 텍스트] .usd는 텍스트를 강제하지 않습니다. 바이너리일 수도 있습니다.
- **B.** Encoding is read from content, not name / 인코딩을 이름이 아닌 내용으로 판단해서 ✅
  - [정답] .usd는 파일 내용을 보고 인코딩을 판단하므로 이름이 그대로여도 됩니다. 참조 경로도 그대로 통합니다.
- **C.** Other files store a copy of its data / 다른 파일이 그 데이터의 사본을 저장해서
  - [오답 · 함정: 사본 저장] 참조하는 파일은 경로만 가집니다. 데이터 사본을 갖지 않습니다.
- **D.** USD rewrites the referencing paths / USD가 참조 경로를 자동으로 고쳐 써서
  - [오답 · 함정: 자동 수정] 경로를 고치는 것이 아니라 고칠 필요가 없는 것입니다.

<details><summary>종합 해설</summary>

정답: B. .usd는 내용으로 인코딩을 판단합니다.  
  
왜 그런가요?  
.usd는 텍스트일 수도, 바이너리일 수도 있는 범용 확장자입니다. 확장자를 바꾸지 않고 내부 인코딩을 바꿀 수 있어 이 파일을 참조하는 다른 파일의 경로를 고칠 필요가 없습니다.  
  
기억 팁: 주소는 그대로, 속만 바뀜.  
  
다시 볼 곳: 레슨 「USD 파일 포맷: usda, usdc, usd, usdz」 3단계 '.usd: 내용을 보고 판단하는 범용 확장자'

</details>

### Q-D1-156 · 1.3 · Intermediate · 분석 · doc-verified

A reviewer receives robot.usdz, opens a layer inside it, and wants to save a fix directly into the package. What is the best guidance?

> 리뷰어가 robot.usdz를 받아 안의 레이어를 열었고, 수정 사항을 패키지 안에 바로 저장하려 합니다. 가장 알맞은 지침은 무엇입니까?

- **A.** Compress it again to unlock editing / 다시 압축하면 편집이 풀린다
  - [오답 · 함정: 압축 해제·재압축] USDZ는 원래 압축하지 않은 묶음입니다. 압축으로 편집 여부가 바뀌지 않습니다.
- **B.** Save into the package; it is editable / 패키지 안에 저장한다. 편집 가능하다
  - [오답 · 함정: usdz 편집] USDZ는 배포·전달용이라 그 안을 직접 고쳐 쓰는 형식이 아닙니다.
- **C.** Rename it to .usdc and then edit / .usdc로 이름을 바꾼 뒤 편집한다
  - [오답 · 함정: 이름 변경] 이름을 바꿔도 패키지가 레이어 파일이 되지 않습니다.
- **D.** Treat as read-only; edit the sources / 읽기 전용으로 보고 원본 레이어를 고친다 ✅
  - [정답] USDZ 안의 레이어는 열어 읽을 수 있지만 직접 고쳐 쓰는 형식이 아닙니다. 원본 레이어를 고친 뒤 다시 묶습니다.

<details><summary>종합 해설</summary>

정답: D. USDZ는 읽기 전용처럼 다룹니다.  
  
왜 그런가요?  
.usdz 안의 레이어를 그대로 열어 읽을 수는 있지만 그 안을 직접 고쳐 쓰는 형식은 아니므로, 배포·전달용으로 읽기 전용처럼 다룹니다. 수정은 원본 레이어에서 합니다.  
  
기억 팁: 택배 상자는 열어 보되 고치는 건 공장에서.  
  
다시 볼 곳: 레슨 「USD 파일 포맷: usda, usdc, usd, usdz」 4단계 '.usdz: 배달 상자, 작업 파일이 아니다'

</details>

### Q-D1-157 · 1.3 · Intermediate · 분석 · doc-verified

A colleague proposes converting every working layer to .usdz 'because it is the most efficient USD format'. What is wrong with the reasoning?

> 동료가 '가장 효율적인 USD 포맷이니' 모든 작업 레이어를 .usdz로 바꾸자고 합니다. 이 판단의 문제는 무엇입니까?

- **A.** USDZ is for delivery, not efficiency / USDZ는 효율이 아니라 전달용이다 ✅
  - [정답] USDZ는 리뷰어나 고객에게 보내는 마지막 단계에 쓰며, '가장 효율적인 형식'이라서 쓰는 것이 아닙니다.
- **B.** Nothing; USDZ is the fastest to load / 문제없다. USDZ가 가장 빨리 로드된다
  - [오답 · 함정: usdz = 속도] 빠른 로딩이 목적이면 .usdc입니다. USDZ는 전달용 묶음입니다.
- **C.** USDZ cannot hold any geometry / USDZ는 지오메트리를 담을 수 없다
  - [오답 · 함정: 내용 제한] USDZ 안의 레이어는 지오메트리를 담을 수 있습니다. 문제는 용도입니다.
- **D.** USDZ only works on mobile devices / USDZ는 모바일 기기에서만 작동한다
  - [오답 · 함정: 기기 제한] 기기 제한 때문이 아닙니다. 작업 레이어는 편집 가능한 파일이어야 합니다.

<details><summary>종합 해설</summary>

정답: A. USDZ는 효율이 아니라 전달을 위한 것입니다.  
  
왜 그런가요?  
여러 팀이 레이어로 나눠 편집하는 파이프라인에는 .usd/.usdc(또는 .usda) 레이어가 필요합니다. USDZ는 리뷰어나 고객에게 보내는 마지막 단계에 쓰며 압축한 것도 아닙니다.  
  
기억 팁: usdz = 마지막 배송.  
  
다시 볼 곳: 레슨 「USD 파일 포맷: usda, usdc, usd, usdz」 4단계 '.usdz: 배달 상자, 작업 파일이 아니다', 5단계 '파이프라인에서는 레이어, 마지막에 USDZ'

</details>

### Q-D1-158 · 1.3 · Intermediate · 적용 · doc-verified

You must email a robot with its textures to a client who has no access to your file server. Which step fits the format guidance?

> 파일 서버에 접근할 수 없는 고객에게 로봇과 텍스처를 이메일로 보내야 합니다. 포맷 지침에 맞는 단계는 무엇입니까?

- **A.** Rename every texture to .usd / 모든 텍스처 이름을 .usd로 바꾼다
  - [오답 · 함정: 이름 변경] 텍스처 이름을 바꿔도 레이어가 되지 않으며 묶이지도 않습니다.
- **B.** Send only the root .usda file / 루트 .usda 파일만 보낸다
  - [오답 · 함정: 루트만] 루트 레이어만 보내면 참조하는 텍스처와 레이어가 빠집니다.
- **C.** Convert the root to .usdc and send it / 루트를 .usdc로 바꿔 보낸다
  - [오답 · 함정: 바이너리 전달] .usdc도 단일 레이어라 텍스처를 함께 담지 않습니다.
- **D.** Bundle the layers and textures as .usdz / 레이어와 텍스처를 .usdz로 묶는다 ✅
  - [정답] 고객에게 보내는 마지막 단계에는 의존 파일까지 한 파일로 묶은 .usdz가 알맞습니다.

<details><summary>종합 해설</summary>

정답: D. 의존 파일까지 보내려면 .usdz로 묶습니다.  
  
왜 그런가요?  
.usdz는 여러 레이어와 텍스처 같은 의존 파일을 하나로 묶는 패키지입니다. 리뷰어나 고객에게 보내는 마지막 단계에 씁니다.  
  
기억 팁: 보낼 땐 한 상자.  
  
다시 볼 곳: 레슨 「USD 파일 포맷: usda, usdc, usd, usdz」 4단계 '.usdz: 배달 상자, 작업 파일이 아니다', 5단계 '파이프라인에서는 레이어, 마지막에 USDZ'

</details>

### Q-D1-159 · 1.3 · Intermediate · 적용 · doc-verified

A pipeline stores a robot as robot.usda. Later the team wants binary for speed but fears breaking 40 references to robot.usda. What would have avoided the problem?

> 파이프라인이 로봇을 robot.usda로 저장했습니다. 이후 속도를 위해 바이너리로 바꾸고 싶지만 robot.usda를 가리키는 레퍼런스 40개가 깨질까 걱정합니다. 무엇을 했다면 이 문제를 피할 수 있었습니까?

- **A.** Storing it in the session layer / 로봇을 세션 레이어에만 저장하기
  - [오답 · 함정: 세션 레이어] 세션 레이어는 저장되지 않는 임시 편집용입니다. 에셋을 둘 곳이 아닙니다.
- **B.** Packaging it as robot.usdz / 처음부터 robot.usdz로 묶어 두기
  - [오답 · 함정: usdz] .usdz는 전달용 패키지라 작업 레이어 이름 문제를 풀지 않습니다.
- **C.** Naming it robot.usd from the start / 처음부터 robot.usd로 이름 짓기 ✅
  - [정답] .usd 확장자는 인코딩을 내용으로 판단하므로, 텍스트에서 바이너리로 바꿔도 경로를 고칠 필요가 없습니다.
- **D.** Writing all references as variants / 모든 레퍼런스를 배리언트로 바꾸기
  - [오답 · 함정: 배리언트] 배리언트는 대안 선택 장치입니다. 인코딩 변경과 관계없습니다.

<details><summary>종합 해설</summary>

정답: C. 범용 .usd 이름이 경로 변경을 막아 줍니다.  
  
왜 그런가요?  
.usd는 텍스트·바이너리 어느 쪽도 될 수 있어, 확장자를 바꾸지 않고 내부 인코딩을 바꿀 수 있습니다. 그래서 참조하는 다른 파일의 경로를 고칠 필요가 없습니다.  
  
기억 팁: 처음부터 중립 이름.  
  
다시 볼 곳: 레슨 「USD 파일 포맷: usda, usdc, usd, usdz」 3단계 '.usd: 내용을 보고 판단하는 범용 확장자'

</details>

### Q-D1-160 · 1.3 · Advanced · 분석 · 심화 · code-verified

What does this code print?

> 다음 코드는 무엇을 출력합니까?

```python
import os, tempfile
from pxr import Usd, Sdf
d = tempfile.mkdtemp()
def make(name, color):
    s = Usd.Stage.CreateNew(os.path.join(d, name))
    s.OverridePrim("/Bot").CreateAttribute("look", Sdf.ValueTypeNames.String).Set(color)
    s.Save()
make("strong.usda", "red")
make("weak.usdc", "blue")
root = Usd.Stage.CreateInMemory()
root.GetRootLayer().subLayerPaths = [os.path.join(d, "strong.usda"), os.path.join(d, "weak.usdc")]
print(root.GetAttributeAtPath("/Bot.look").Get())
```

- **A.** blue
  - [오답 · 함정: 바이너리가 강함] 바이너리 레이어가 더 강하다는 생각은 틀립니다. subLayers 목록의 앞쪽이 더 강합니다.
- **B.** red ✅
  - [정답] 더 강한 텍스트 레이어의 오피니언이 이깁니다. 약한 쪽이 바이너리라는 사실은 강도에 영향이 없습니다.
- **C.** None
  - [오답 · 함정: 포맷 혼합 실패] 포맷이 섞여도 정상 합성됩니다. 값이 사라지지 않습니다.
- **D.** purple
  - [오답 · 함정: 값 혼합] 오피니언은 섞이지 않습니다. 가장 강한 오피니언 하나만 남습니다.

<details><summary>종합 해설</summary>

정답: B. 포맷이 아니라 레이어 순서가 강도를 정합니다.  
  
왜 그런가요?  
root의 subLayers 목록에서 앞쪽 strong.usda가 뒤쪽 weak.usdc보다 강합니다. .usda든 .usdc든 포맷(인코딩)은 강도에 아무 영향을 주지 않습니다.  
  
기억 팁: 제본보다 책장 순서.  
  
다시 볼 곳: 레슨 「USD 파일 포맷: usda, usdc, usd, usdz」 6단계 '포맷은 강도와 관계없다'

</details>

### Q-D1-161 · 1.3 · Advanced · 분석 · doc-verified

A partner says: 'Your .usdz is huge, so it must be uncompressed by mistake. Please compress it like a normal zip.' What is the best reply?

> 협력사가 '.usdz가 너무 크니 실수로 압축을 안 한 것 같다. 일반 zip처럼 압축해 달라'고 합니다. 가장 알맞은 답은 무엇입니까?

- **A.** Send a .usdc instead; it is a smaller .usdz / .usdc를 보낸다. 더 작은 .usdz다
  - [오답 · 함정: usdc = 작은 usdz] .usdc는 단일 바이너리 레이어입니다. USDZ의 압축판이 아니며 텍스처도 담지 않습니다.
- **B.** Agree; compress it to shrink the package / 동의한다. 압축해서 패키지를 줄인다
  - [오답 · 함정: 압축이 정상] USDZ는 압축하지 않는 것이 정상입니다. 압축하면 바로 읽는 구조와 맞지 않습니다.
- **C.** Convert each inner layer to .usda first / 먼저 안의 레이어를 모두 .usda로 바꾼다
  - [오답 · 함정: 텍스트로 축소] 텍스트는 오히려 더 큽니다. 크기를 줄이는 방법이 아닙니다.
- **D.** It is uncompressed by design for direct reads / 바로 읽도록 원래 압축하지 않는 형식이다 ✅
  - [정답] .usdz는 압축하지 않은 아카이브로, 데이터를 바로 읽을 수 있도록 정렬되어 있습니다. 실수가 아닙니다.

<details><summary>종합 해설</summary>

정답: D. USDZ는 원래 압축하지 않은 묶음입니다.  
  
왜 그런가요?  
.usdz는 압축하지 않은(zip stored) 아카이브로, 데이터를 바로 읽을 수 있도록 정렬되어 있습니다. 'USDC를 더 작게 압축한 것'이 아닙니다.  
  
기억 팁: usdz = 압축 아닌 정렬 상자.  
  
다시 볼 곳: 레슨 「USD 파일 포맷: usda, usdc, usd, usdz」 4단계 '.usdz: 배달 상자, 작업 파일이 아니다'

</details>

### Q-D1-162 · 1.3 · Advanced · 분석 · doc-verified

A team converts a heavy lighting layer from .usda to .usdc and then reports that its lights 'became weaker' in the shot. What is the most likely explanation?

> 팀이 무거운 조명 레이어를 .usda에서 .usdc로 바꾼 뒤 샷에서 조명이 '약해졌다'고 보고합니다. 가장 가능성이 높은 설명은 무엇입니까?

- **A.** Another change; encoding is irrelevant / 다른 변경 탓이다. 인코딩은 무관하다 ✅
  - [정답] 포맷은 강도에 영향이 없으므로 레이어 순서나 아크 같은 다른 변경을 찾아야 합니다.
- **B.** Binary layers are always weaker than text / 바이너리 레이어는 항상 텍스트보다 약하다
  - [오답 · 함정: 포맷 = 강도] 포맷과 강도는 관계가 없습니다. 바이너리라서 약해지지 않습니다.
- **C.** Crate rounds light values down on save / Crate가 저장 시 조명 값을 내림한다
  - [오답 · 함정: 값 손실] 인코딩을 바꿔도 값은 그대로 보존됩니다. 내림 같은 처리는 없습니다.
- **D.** usdcat lowers stack position on convert / usdcat 변환이 스택 위치를 낮춘다
  - [오답 · 함정: 변환 = 순서 변경] 변환은 파일 인코딩만 바꿉니다. 레이어 스택 순서는 그대로입니다.

<details><summary>종합 해설</summary>

정답: A. 인코딩 때문이 아니니 다른 원인을 찾습니다.  
  
왜 그런가요?  
어떤 오피니언이 이기는지는 레이어 스택에서의 위치와 컴포지션 아크가 정하며, 포맷(인코딩)은 강도에 아무 영향을 주지 않습니다. 변환과 함께 바뀐 순서나 경로를 확인합니다.  
  
기억 팁: 제본을 바꿔도 순위는 그대로.  
  
다시 볼 곳: 레슨 「USD 파일 포맷: usda, usdc, usd, usdz」 6단계 '포맷은 강도와 관계없다'

</details>

### Q-D1-163 · 1.4 · Beginner · 기억 · doc-verified

Which schema domain describes lights such as DomeLight and RectLight?

> DomeLight나 RectLight 같은 조명을 기술하는 스키마 도메인은 무엇입니까?

- **A.** UsdShade
  - [오답 · 함정: 재질과 혼동] UsdShade는 재질과 셰이더, 재질 바인딩을 다룹니다. 조명 도메인이 아닙니다.
- **B.** UsdLux ✅
  - [정답] UsdLux는 DistantLight, DomeLight, RectLight 같은 조명을 다루는 스키마 도메인입니다.
- **C.** UsdGeom
  - [오답 · 함정: 형상과 혼동] UsdGeom은 메시, Xform, 카메라 같은 형상을 다룹니다. 조명은 UsdLux입니다.
- **D.** UsdSkel
  - [오답 · 함정: 스켈레톤과 혼동] UsdSkel은 스켈레톤과 스키닝을 다룹니다. 조명과 관계없습니다.

<details><summary>종합 해설</summary>

정답: B. 조명 도메인은 UsdLux입니다.  
  
왜 그런가요?  
OpenUSD는 영역별 스키마 묶음(도메인)을 제공합니다. UsdLux는 조명, UsdShade는 재질, UsdGeom은 형상을 다룹니다.  
  
기억 팁: Lux = 빛의 단위.  
  
다시 볼 곳: 레슨 「표현 가능한 데이터 영역: 기술(description)과 실행(behavior)」 1단계 '스키마 도메인: USD가 표현하는 영역', 2단계 '조명, 스켈레톤, 물리'

</details>

### Q-D1-164 · 1.4 · Beginner · 기억 · doc-verified

A character rig needs bones, skin weights bound to a mesh, and a walk cycle driven by those bones. Which domain describes this?

> 캐릭터 리그에 뼈대, 메시에 연결된 스킨 가중치, 뼈대로 움직이는 걷기 동작이 필요합니다. 이를 기술하는 도메인은 무엇입니까?

- **A.** UsdSkel ✅
  - [정답] UsdSkel은 스켈레톤, 스키닝, 스켈레탈 애니메이션을 다루는 스키마 도메인입니다.
- **B.** UsdPhysics
  - [오답 · 함정: 조인트와 혼동] UsdPhysics의 조인트는 물리 연결입니다. 스키닝용 스켈레톤은 UsdSkel입니다.
- **C.** UsdLux
  - [오답 · 함정: 조명과 혼동] UsdLux는 조명을 다룹니다. 스켈레톤과 관계없습니다.
- **D.** UsdShade
  - [오답 · 함정: 재질과 혼동] UsdShade는 재질과 셰이더를 다룹니다. 캐릭터 뼈대를 기술하지 않습니다.

<details><summary>종합 해설</summary>

정답: A. 스켈레톤·스키닝은 UsdSkel입니다.  
  
왜 그런가요?  
UsdSkel은 스켈레톤, 스키닝, 스켈레탈 애니메이션을 다룹니다. 물리 조인트와 질량은 UsdPhysics가 다룹니다.  
  
기억 팁: Skel = skeleton.  
  
다시 볼 곳: 레슨 「표현 가능한 데이터 영역: 기술(description)과 실행(behavior)」 2단계 '조명, 스켈레톤, 물리'

</details>

### Q-D1-165 · 1.4 · Beginner · 기억 · doc-verified

Materials, shaders, and material bindings belong to which schema domain?

> 재질, 셰이더, 재질 바인딩은 어느 스키마 도메인에 속합니까?

- **A.** UsdGeom
  - [오답 · 함정: 형상에 포함] UsdGeom은 메시와 Xform, 카메라 같은 형상을 다룹니다. 재질은 UsdShade입니다.
- **B.** UsdShade ✅
  - [정답] UsdShade는 재질(Material), 셰이더(Shader), 재질 바인딩을 다루는 스키마 도메인입니다.
- **C.** UsdLux
  - [오답 · 함정: 빛 = 색] UsdLux는 조명입니다. 표면의 재질과 셰이더는 UsdShade가 다룹니다.
- **D.** UsdPhysics
  - [오답 · 함정: 물리 재질] UsdPhysics는 리지드 바디와 충돌, 질량을 다룹니다. 렌더 재질 바인딩은 UsdShade입니다.

<details><summary>종합 해설</summary>

정답: B. 재질·셰이더는 UsdShade입니다.  
  
왜 그런가요?  
UsdShade는 재질, 셰이더, 재질 바인딩을 다룹니다. 형상은 UsdGeom, 조명은 UsdLux가 맡습니다.  
  
기억 팁: Shade = 색칠.  
  
다시 볼 곳: 레슨 「표현 가능한 데이터 영역: 기술(description)과 실행(behavior)」 1단계 '스키마 도메인: USD가 표현하는 영역'

</details>

### Q-D1-166 · 1.4 · Beginner · 이해 · doc-verified

A USD file says a link is a rigid body with a mass of 2 kg. What actually makes the link fall under gravity?

> USD 파일에 어떤 링크가 질량 2kg의 리지드 바디라고 적혀 있습니다. 실제로 그 링크가 중력으로 떨어지게 만드는 것은 무엇입니까?

- **A.** The USD file runs physics on open / USD 파일이 열릴 때 물리를 실행한다
  - [오답 · 함정: USD가 실행] USD 자체가 물리 시뮬레이션을 돌리지는 않습니다. 실행은 런타임의 몫입니다.
- **B.** A physics runtime reading the data / 데이터를 읽는 물리 런타임 ✅
  - [정답] USD는 데이터를 기술만 합니다. 중력과 충돌 계산은 Isaac Sim 같은 런타임(물리 엔진)이 수행합니다.
- **C.** The mass value moves it by itself / 질량 값이 스스로 링크를 움직인다
  - [오답 · 함정: 값이 동작] 질량 값은 기술일 뿐입니다. 읽고 계산하는 프로그램이 있어야 움직입니다.
- **D.** The text editor that saves the file / 파일을 저장하는 텍스트 편집기
  - [오답 · 함정: 편집기 실행] 편집기는 내용을 고칠 뿐 시뮬레이션을 하지 않습니다.

<details><summary>종합 해설</summary>

정답: B. 동작은 런타임이 데이터를 읽어 실행합니다.  
  
왜 그런가요?  
USD 파일에 질량과 리지드 바디를 적을 수는 있지만 USD 자체가 물리 시뮬레이션을 돌리지는 않습니다. 시뮬레이션은 런타임(물리 엔진)이 이 데이터를 읽어 수행합니다.  
  
기억 팁: 악보는 소리를 내지 않는다.  
  
다시 볼 곳: 레슨 「표현 가능한 데이터 영역: 기술(description)과 실행(behavior)」 3단계 '기술(description)과 실행(behavior)의 구분'

</details>

### Q-D1-167 · 1.4 · Beginner · 이해 · doc-verified

In the 'sheet music and performer' analogy for USD, what plays the role of the performer?

> USD를 '악보와 연주자'에 비유할 때 연주자 역할을 하는 것은 무엇입니까?

- **A.** The schema domain such as UsdPhysics / UsdPhysics 같은 스키마 도메인
  - [오답 · 함정: 스키마 = 연주자] 스키마는 악보의 기호 체계에 가깝습니다. 실행하는 쪽이 아닙니다.
- **B.** The USD layer that stores the data / 데이터를 담은 USD 레이어
  - [오답 · 함정: 레이어 = 연주자] 레이어는 악보에 해당합니다. 적혀 있을 뿐 스스로 실행하지 않습니다.
- **C.** The runtime, such as a physics engine / 물리 엔진 같은 런타임 ✅
  - [정답] 악보(USD)는 무엇을 할지 적어 두고, 연주자(런타임)가 그것을 읽어 실제 동작을 만듭니다.
- **D.** The file extension such as .usdc / .usdc 같은 파일 확장자
  - [오답 · 함정: 포맷 = 연주자] 확장자는 저장 방식일 뿐입니다. 동작을 만들지 않습니다.

<details><summary>종합 해설</summary>

정답: C. 연주자 = 런타임, 악보 = USD입니다.  
  
왜 그런가요?  
USD는 악보(기술), Isaac Sim 같은 물리 엔진은 연주자(실행)입니다. 악보를 못 읽는 연주자에게는 그 부분이 그냥 무시됩니다.  
  
기억 팁: 악보 = USD, 연주 = 런타임.  
  
다시 볼 곳: 레슨 「표현 가능한 데이터 영역: 기술(description)과 실행(behavior)」 3단계 '기술(description)과 실행(behavior)의 구분'

</details>

### Q-D1-168 · 1.4 · Beginner · 이해 · doc-verified

How is a robot's revolute joint represented in USD physics data?

> USD 물리 데이터에서 로봇의 회전 조인트는 어떻게 표현됩니까?

- **A.** A separate joint prim linking bodies / 바디를 잇는 별도 조인트 프림 ✅
  - [정답] 조인트는 별도의 조인트 프림이며, physics:body0/body1 릴레이션십으로 두 바디를 연결합니다.
- **B.** As an attribute on the mesh it moves / 움직이는 메시의 어트리뷰트로
  - [오답 · 함정: 메시 속성] 조인트를 메시의 어트리뷰트로 표현한다는 것은 시험에서 자주 나오는 함정입니다.
- **C.** As a material bound to both meshes / 두 메시에 바인딩한 재질로
  - [오답 · 함정: 재질] 재질은 표면 모양을 다룹니다. 물리 연결과 관계없습니다.
- **D.** As a variant on the robot's root prim / 로봇 루트 프림의 배리언트로
  - [오답 · 함정: 배리언트] 배리언트는 대안 선택 장치입니다. 바디 연결을 기술하지 않습니다.

<details><summary>종합 해설</summary>

정답: A. 조인트는 별도 프림 + body0/body1 릴레이션십입니다.  
  
왜 그런가요?  
조인트는 메시에 붙은 속성이 아니라 별도의 조인트 프림이며, 릴레이션십(physics:body0/body1)으로 두 바디를 연결합니다.  
  
기억 팁: 조인트 = 두 바디를 잇는 독립 부품.  
  
다시 볼 곳: 레슨 「표현 가능한 데이터 영역: 기술(description)과 실행(behavior)」 5단계 '조인트는 별도 프림'

</details>

### Q-D1-169 · 1.4 · Intermediate · 분석 · doc-verified

A robot USD with UsdPhysics data opens in a viewer that only understands geometry. What is the expected result?

> UsdPhysics 데이터가 있는 로봇 USD를 형상만 이해하는 뷰어에서 엽니다. 예상되는 결과는 무엇입니까?

- **A.** The viewer simulates physics anyway / 뷰어가 어쨌든 물리를 시뮬레이션한다
  - [오답 · 함정: 자동 실행] 물리를 실행할 런타임이 없으면 시뮬레이션은 일어나지 않습니다.
- **B.** The file fails to open at all / 파일이 아예 열리지 않는다
  - [오답 · 함정: 열기 실패] 모르는 스키마가 있어도 파일은 열립니다. 해당 부분이 무시될 뿐입니다.
- **C.** Shapes show, physics data is ignored / 형상은 보이고 물리 데이터는 무시된다 ✅
  - [정답] 받는 쪽이 그 스키마를 이해하고 실행할 수 없으면 형상은 보이지만 물리 속성은 무시될 수 있습니다.
- **D.** The physics data is deleted on open / 열 때 물리 데이터가 삭제된다
  - [오답 · 함정: 데이터 삭제] 무시하는 것이지 파일에서 지우는 것이 아닙니다. 다른 툴에서는 다시 쓰입니다.

<details><summary>종합 해설</summary>

정답: C. 모르는 스키마는 무시되고 형상만 보일 수 있습니다.  
  
왜 그런가요?  
'파일이 열린다 = 동작이 동일하다'가 아닙니다. 다른 앱에서 같은 결과를 얻으려면 해당 스키마를 이해하고 그 동작을 실행할 런타임이 있어야 합니다.  
  
기억 팁: 악보를 못 읽으면 그 부분은 건너뛴다.  
  
다시 볼 곳: 레슨 「표현 가능한 데이터 영역: 기술(description)과 실행(behavior)」 4단계 '다른 앱에서 같은 결과를 얻으려면'

</details>

### Q-D1-170 · 1.4 · Intermediate · 적용 · doc-verified

A partner asks: 'If we load your robot USD, will its joints behave exactly as in your simulator?' What two conditions must hold?

> 협력사가 '당신들의 로봇 USD를 불러오면 조인트가 당신들 시뮬레이터와 똑같이 동작하나요?'라고 묻습니다. 어떤 두 조건이 갖춰져야 합니까?

- **A.** The joints are stored as mesh attributes / 조인트가 메시 어트리뷰트로 저장되어야
  - [오답 · 함정: 메시 속성] 조인트는 별도 프림으로 기술합니다. 저장 위치가 조건이 아닙니다.
- **B.** The file opens and uses .usdc encoding / 파일이 열리고 .usdc 인코딩이어야
  - [오답 · 함정: 열림 + 포맷] 열린다고 동작이 같지 않으며 포맷은 동작과 관계없습니다.
- **C.** Their tool knows the schema and runs it / 툴이 스키마를 이해하고 실행해야 ✅
  - [정답] 같은 결과를 얻으려면 (1) 해당 스키마를 이해하고 (2) 그 동작을 실행할 런타임이 있어야 합니다.
- **D.** The file is packaged as .usdz with textures / 텍스처와 함께 .usdz로 묶여야
  - [오답 · 함정: 패키지] .usdz는 전달 방식입니다. 받는 쪽의 실행 능력을 보장하지 않습니다.

<details><summary>종합 해설</summary>

정답: C. 스키마 이해 + 실행할 런타임, 두 가지가 필요합니다.  
  
왜 그런가요?  
다른 애플리케이션에서 같은 결과를 얻으려면 해당 스키마를 이해하고, 그 동작을 실행할 런타임이 있어야 합니다. 파일이 열리는 것만으로는 부족합니다.  
  
기억 팁: 읽을 줄 알고, 연주할 줄 알아야.  
  
다시 볼 곳: 레슨 「표현 가능한 데이터 영역: 기술(description)과 실행(behavior)」 4단계 '다른 앱에서 같은 결과를 얻으려면'

</details>

### Q-D1-171 · 1.4 · Intermediate · 적용 · doc-verified

A warehouse model needs conveyor collision shapes, box masses, and a physics scene with gravity. Which schema domain covers all of these?

> 창고 모델에 컨베이어 충돌 형상, 상자 질량, 중력이 있는 물리 씬이 필요합니다. 이 모두를 다루는 스키마 도메인은 무엇입니까?

- **A.** UsdGeom alone / UsdGeom만으로
  - [오답 · 함정: 형상 = 충돌] UsdGeom은 보이는 형상을 기술합니다. 충돌·질량·물리 씬은 UsdPhysics입니다.
- **B.** UsdPhysics ✅
  - [정답] UsdPhysics는 리지드 바디, 충돌체, 질량, 조인트, 물리 씬을 기술합니다.
- **C.** UsdSkel alone / UsdSkel만으로
  - [오답 · 함정: 스켈레톤] UsdSkel은 캐릭터 스키닝용입니다. 물리 씬을 다루지 않습니다.
- **D.** UsdShade alone / UsdShade만으로
  - [오답 · 함정: 재질] UsdShade는 렌더 재질을 다룹니다. 질량이나 중력과 관계없습니다.

<details><summary>종합 해설</summary>

정답: B. 충돌·질량·물리 씬은 UsdPhysics입니다.  
  
왜 그런가요?  
UsdPhysics는 리지드 바디, 충돌체, 질량, 조인트, 물리 씬을 다룹니다. 단, 이것도 기술일 뿐이고 실행은 물리 엔진이 합니다.  
  
기억 팁: Physics = 물리 기술서.  
  
다시 볼 곳: 레슨 「표현 가능한 데이터 영역: 기술(description)과 실행(behavior)」 2단계 '조명, 스켈레톤, 물리', 3단계 '기술(description)과 실행(behavior)의 구분'

</details>

### Q-D1-172 · 1.4 · Intermediate · 적용 · doc-verified

A digital twin needs a mesh for each machine, a transform for placement, and a camera for a monitoring view. Which domain covers these?

> 디지털 트윈에 기계마다 메시, 배치용 변환, 모니터링 시점용 카메라가 필요합니다. 이것들을 다루는 도메인은 무엇입니까?

- **A.** UsdShade
  - [오답 · 함정: 모니터 = 재질] UsdShade는 재질과 셰이더입니다. 카메라를 정의하지 않습니다.
- **B.** UsdLux
  - [오답 · 함정: 시점 = 조명] UsdLux는 조명입니다. 카메라와 메시는 UsdGeom에 있습니다.
- **C.** UsdPhysics
  - [오답 · 함정: 배치 = 물리] 배치 변환은 형상 도메인입니다. UsdPhysics는 질량과 충돌을 다룹니다.
- **D.** UsdGeom ✅
  - [정답] UsdGeom은 메시, 변환(Xform), 기본 도형, 포인트·커브, 카메라를 다룹니다.

<details><summary>종합 해설</summary>

정답: D. 메시·Xform·카메라는 UsdGeom입니다.  
  
왜 그런가요?  
UsdGeom은 메시, 변환(Xform), 기본 도형, 포인트·커브, 카메라를 다룹니다. 재질은 UsdShade, 조명은 UsdLux가 맡습니다.  
  
기억 팁: Geom = 모양과 위치와 시점.  
  
다시 볼 곳: 레슨 「표현 가능한 데이터 영역: 기술(description)과 실행(behavior)」 1단계 '스키마 도메인: USD가 표현하는 영역'

</details>

### Q-D1-173 · 1.4 · Intermediate · 분석 · doc-verified

A team says: 'We set joint limits of -90° to 90° in USD, so USD will stop the arm at 90°.' What is wrong?

> 팀이 'USD에 조인트 한계를 -90°~90°로 적었으니 USD가 팔을 90°에서 멈출 것'이라고 말합니다. 무엇이 틀렸습니까?

- **A.** Nothing; USD enforces joint limits / 문제없다. USD가 한계를 강제한다
  - [오답 · 함정: USD 강제] USD 자체가 물리 시뮬레이션을 돌리지 않으므로 강제하지 않습니다.
- **B.** Limits must be stored on the mesh / 한계는 메시에 저장해야 한다
  - [오답 · 함정: 메시 저장] 조인트 정보는 별도 조인트 프림에 둡니다. 핵심 오류는 실행 주체입니다.
- **C.** USD stops it at 0° instead of 90° / USD는 90°가 아니라 0°에서 멈춘다
  - [오답 · 함정: 다른 값] USD는 어떤 각도에서도 직접 멈추게 하지 않습니다.
- **D.** Runtime, not USD, enforces limits / USD는 한계를 기술만 하고 런타임이 지킨다 ✅
  - [정답] 한계 값은 기술일 뿐이고, 그 범위에서 멈추게 하는 계산은 물리 엔진이 수행합니다.

<details><summary>종합 해설</summary>

정답: D. 한계를 지키게 하는 것은 런타임입니다.  
  
왜 그런가요?  
USD 파일에 '이 조인트는 -90°~90° 범위로 회전한다'고 적을 수 있지만 USD 자체가 물리 시뮬레이션을 돌리지는 않습니다. 런타임(물리 엔진)이 이 데이터를 읽어 수행합니다.  
  
기억 팁: 적는 것과 지키는 것은 다르다.  
  
다시 볼 곳: 레슨 「표현 가능한 데이터 영역: 기술(description)과 실행(behavior)」 3단계 '기술(description)과 실행(behavior)의 구분'

</details>

### Q-D1-174 · 1.4 · Advanced · 분석 · 심화 · code-verified

What does this code print?

> 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, UsdGeom, UsdPhysics
stage = Usd.Stage.CreateInMemory()
link = UsdGeom.Cube.Define(stage, "/Robot/Link1")
joint = UsdPhysics.RevoluteJoint.Define(stage, "/Robot/Joint1")
joint.CreateBody0Rel().SetTargets(["/Robot/Base"])
joint.CreateBody1Rel().SetTargets(["/Robot/Link1"])
print(joint.GetPrim().GetTypeName(), link.GetPrim().HasRelationship("physics:body1"))
```

- **A.** Cube True
  - [오답 · 함정: 조인트 = 메시 속성] 조인트를 메시의 일부로 보는 함정입니다. 조인트는 별도 프림입니다.
- **B.** PhysicsRevoluteJoint True
  - [오답 · 함정: 메시에 연결 저장] body0/body1 릴레이션십은 조인트 프림에 있습니다. 링크 프림에는 없습니다.
- **C.** PhysicsRevoluteJoint False ✅
  - [정답] 조인트는 독립된 프림 타입으로 정의되고, 링크 메시에는 body1 릴레이션십이 생기지 않습니다.
- **D.** Xform False
  - [오답 · 함정: 조인트 = 변환] 조인트 프림의 타입은 PhysicsRevoluteJoint입니다. Xform이 아닙니다.

<details><summary>종합 해설</summary>

정답: C. 조인트는 별도 프림이고 연결은 조인트에 있습니다.  
  
왜 그런가요?  
조인트는 메시에 붙은 속성이 아니라 별도의 조인트 프림이며, 릴레이션십(physics:body0/body1)으로 두 바디를 연결합니다. 그래서 링크 쪽에는 그 릴레이션십이 없습니다.  
  
기억 팁: 연결선은 조인트가 쥐고 있다.  
  
다시 볼 곳: 레슨 「표현 가능한 데이터 영역: 기술(description)과 실행(behavior)」 5단계 '조인트는 별도 프림'

</details>

### Q-D1-175 · 1.4 · Advanced · 분석 · 심화 · code-verified

What does this code print?

> 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, UsdGeom, UsdPhysics
stage = Usd.Stage.CreateInMemory()
box = UsdGeom.Cube.Define(stage, "/World/Box").GetPrim()
body = UsdPhysics.RigidBodyAPI.Apply(box)
UsdPhysics.MassAPI.Apply(box).CreateMassAttr(2.0)
print(body.GetVelocityAttr().Get(100))
```

- **A.** (0, 0, -981)
  - [오답 · 함정: 시간 경과 계산] 시간 코드 100에서 읽어도 시뮬레이션이 없으면 속도는 바뀌지 않습니다.
- **B.** (0, 0, -9.81)
  - [오답 · 함정: 중력 자동 적용] 중력을 계산해 속도를 바꾸는 것은 물리 엔진입니다. USD는 값을 계산하지 않습니다.
- **C.** (0, 0, 0) ✅
  - [정답] 질량과 리지드 바디를 기술해도 USD는 시뮬레이션하지 않으므로, 어느 시간에 읽어도 속도는 기본값 그대로입니다.
- **D.** None
  - [오답 · 함정: 값 없음] velocity 어트리뷰트에는 스키마 기본값이 있어 None이 아닌 (0, 0, 0)이 나옵니다.

<details><summary>종합 해설</summary>

정답: C. USD는 기술만 하므로 속도가 변하지 않습니다.  
  
왜 그런가요?  
USD 파일에 질량 2kg의 리지드 바디라고 적을 수 있지만 USD 자체가 물리 시뮬레이션을 돌리지는 않습니다. 시뮬레이션은 런타임(물리 엔진)이 이 데이터를 읽어 수행합니다.  
  
기억 팁: 악보만 두면 소리는 0.  
  
다시 볼 곳: 레슨 「표현 가능한 데이터 영역: 기술(description)과 실행(behavior)」 3단계 '기술(description)과 실행(behavior)의 구분'

</details>

### Q-D1-176 · 1.4 · Advanced · 분석 · doc-verified

A robot looks correct in two tools, but its gripper falls through the table only in Tool B. Both opened the same USD. What is the best first explanation?

> 로봇이 두 툴에서 모두 제대로 보이지만 Tool B에서만 그리퍼가 테이블을 뚫고 떨어집니다. 둘 다 같은 USD를 열었습니다. 가장 먼저 의심할 설명은 무엇입니까?

- **A.** The USD file changed between the tools / 두 툴 사이에 USD 파일이 바뀌었다
  - [오답 · 함정: 파일 변경] 둘 다 같은 파일을 열었다는 조건과 맞지 않습니다.
- **B.** Tool B may not run that physics / Tool B가 그 물리를 실행 못할 수 있다 ✅
  - [정답] 같은 파일이 열려도 받는 쪽이 스키마를 이해하고 실행하지 못하면 물리 속성은 무시될 수 있습니다.
- **C.** Tool A ran its physics inside the file / Tool A가 파일 안에서 물리를 돌렸다
  - [오답 · 함정: 파일이 실행] 물리는 파일 안이 아니라 각 툴의 런타임에서 실행됩니다.
- **D.** Collisions only work in .usda files / 충돌은 .usda 파일에서만 동작한다
  - [오답 · 함정: 포맷 조건] 포맷은 동작과 관계없습니다. 충돌을 계산하는 런타임이 필요합니다.

<details><summary>종합 해설</summary>

정답: B. 열림은 같아도 실행 능력이 다를 수 있습니다.  
  
왜 그런가요?  
'파일이 열린다 = 동작이 동일하다'가 아닙니다. 형상은 보이지만 물리 속성은 무시될 수도 있으며, 같은 결과에는 스키마 이해와 실행할 런타임이 모두 필요합니다.  
  
기억 팁: 보이는 것과 움직이는 것은 다르다.  
  
다시 볼 곳: 레슨 「표현 가능한 데이터 영역: 기술(description)과 실행(behavior)」 4단계 '다른 앱에서 같은 결과를 얻으려면'

</details>

### Q-D1-177 · 1.4 · Beginner · 기억 · doc-verified

In exam English, what does 'runtime' mean in the phrase 'USD describes, the runtime executes'?

> 시험 영어 'USD describes, the runtime executes'에서 runtime은 무엇을 뜻합니까?

- **A.** The total length of an animation clip / 애니메이션 클립의 전체 길이
  - [오답 · 함정: 재생 시간] 일상 영어의 '상영 시간'과 혼동한 것입니다. 여기서는 실행 프로그램을 뜻합니다.
- **B.** Software that reads data and performs it / 데이터를 읽어 동작을 수행하는 소프트웨어 ✅
  - [정답] runtime은 기술된 데이터를 읽어 시뮬레이션이나 렌더링을 실제로 수행하는 프로그램입니다.
- **C.** The time a stage takes to open a file / 스테이지가 파일을 여는 데 걸린 시간
  - [오답 · 함정: 로딩 시간] 로딩 속도와 관계없습니다. 동작을 실행하는 소프트웨어를 말합니다.
- **D.** A layer that is never saved to disk / 디스크에 저장되지 않는 레이어
  - [오답 · 함정: 세션 레이어] 그것은 세션 레이어 설명입니다. runtime은 실행 주체입니다.

<details><summary>종합 해설</summary>

정답: B. runtime = 데이터를 읽어 실행하는 프로그램입니다.  
  
왜 그런가요?  
describe vs. execute는 기술하다 vs. 실행하다입니다. USD는 데이터를 기술하고, 물리 엔진 같은 런타임이 그 데이터를 읽어 동작을 수행합니다.  
  
기억 팁: describe = 적다, execute = 해내다.  
  
다시 볼 곳: 레슨 「표현 가능한 데이터 영역: 기술(description)과 실행(behavior)」 3단계 '기술(description)과 실행(behavior)의 구분'

</details>

### Q-D1-178 · 1.4 · Beginner · 이해 · doc-verified

Why does OpenUSD organize schemas into domains such as UsdGeom, UsdShade, and UsdLux?

> OpenUSD가 스키마를 UsdGeom, UsdShade, UsdLux 같은 도메인으로 묶는 이유는 무엇입니까?

- **A.** To describe data for each area of a scene / 장면의 영역별 데이터를 기술하려고 ✅
  - [정답] OpenUSD는 형상, 재질, 조명, 스켈레톤, 물리처럼 영역마다 데이터를 표현할 수 있도록 스키마 묶음(도메인)을 제공합니다.
- **B.** To run each area's simulation in USD / 영역별 시뮬레이션을 USD 안에서 돌리려고
  - [오답 · 함정: USD 실행] 도메인은 데이터를 기술하는 묶음입니다. 실행은 런타임이 합니다.
- **C.** To choose a file format for each area / 영역별로 파일 포맷을 고르려고
  - [오답 · 함정: 포맷 선택] 도메인과 파일 포맷(.usda/.usdc)은 서로 관계가 없습니다.
- **D.** To set the strength order of each area / 영역별 강도 순서를 정하려고
  - [오답 · 함정: 강도 결정] 강도는 레이어 스택과 아크가 정합니다. 도메인은 관계없습니다.

<details><summary>종합 해설</summary>

정답: A. 도메인 = 영역별 데이터 기술 묶음입니다.  
  
왜 그런가요?  
OpenUSD는 다양한 영역의 데이터를 표현(기술)할 수 있도록 스키마 묶음(도메인)을 제공합니다. 동작을 실행하는 것은 각 영역의 런타임입니다.  
  
기억 팁: 도메인 = 분야별 악보 기호집.  
  
다시 볼 곳: 레슨 「표현 가능한 데이터 영역: 기술(description)과 실행(behavior)」 1단계 '스키마 도메인: USD가 표현하는 영역'

</details>

### Q-D1-179 · 1.4 · Beginner · 적용 · doc-verified

A product team adds a sun and a sky dome to a factory scene. Which schema domain should those prims come from?

> 제품 팀이 공장 장면에 태양광과 하늘 돔을 추가합니다. 그 프림들은 어느 스키마 도메인에서 와야 합니까?

- **A.** UsdPhysics
  - [오답 · 함정: 태양 = 물리] UsdPhysics는 질량과 충돌을 다룹니다. 조명과 관계없습니다.
- **B.** UsdGeom
  - [오답 · 함정: 돔 = 형상] 돔 모양이라도 조명이면 UsdLux입니다. UsdGeom은 메시와 카메라입니다.
- **C.** UsdShade
  - [오답 · 함정: 하늘 = 재질] UsdShade는 표면 재질입니다. 빛을 내는 조명 프림은 UsdLux입니다.
- **D.** UsdLux ✅
  - [정답] 태양광(DistantLight)과 하늘 돔(DomeLight)은 조명이므로 UsdLux 도메인의 스키마를 씁니다.

<details><summary>종합 해설</summary>

정답: D. 태양·하늘 조명은 UsdLux입니다.  
  
왜 그런가요?  
UsdLux는 조명(DistantLight, DomeLight, RectLight 등)을 다룹니다. 모양이 돔이라는 이유로 형상 도메인으로 착각하지 않도록 합니다.  
  
기억 팁: 빛이면 Lux.  
  
다시 볼 곳: 레슨 「표현 가능한 데이터 영역: 기술(description)과 실행(behavior)」 2단계 '조명, 스켈레톤, 물리'

</details>

### Q-D1-180 · 1.4 · Beginner · 이해 · doc-verified

Which relationships connect a USD physics joint prim to the two bodies it joins?

> USD 물리 조인트 프림을 연결 대상인 두 바디와 잇는 릴레이션십은 무엇입니까?

- **A.** material:binding on each body / 각 바디의 material:binding
  - [오답 · 함정: 재질 바인딩] material:binding은 재질 연결용입니다. 물리 조인트 연결이 아닙니다.
- **B.** physics:body0 and physics:body1 / physics:body0과 physics:body1 ✅
  - [정답] 조인트 프림은 physics:body0/body1 릴레이션십으로 두 바디를 가리킵니다.
- **C.** xformOp:rotateXYZ on the mesh / 메시에 작성된 xformOp:rotateXYZ 값
  - [오답 · 함정: 회전 어트리뷰트] 회전 값은 어트리뷰트입니다. 조인트의 연결 대상을 가리키지 않습니다.
- **D.** A string path typed on each mesh / 각 메시에 적은 문자열 경로
  - [오답 · 함정: 문자열 경로] 연결은 릴레이션십으로 표현합니다. 메시 쪽 문자열이 아닙니다.

<details><summary>종합 해설</summary>

정답: B. 조인트 연결은 physics:body0/body1입니다.  
  
왜 그런가요?  
조인트는 메시에 붙은 속성이 아니라 별도의 조인트 프림이며, 릴레이션십(physics:body0/body1)으로 두 바디를 연결합니다.  
  
기억 팁: body0, body1 = 양 끝 손잡이.  
  
다시 볼 곳: 레슨 「표현 가능한 데이터 영역: 기술(description)과 실행(behavior)」 5단계 '조인트는 별도 프림'

</details>

### Q-D1-181 · 1.4 · Beginner · 이해 · doc-verified

Which statement about USD and physics simulation is correct?

> USD와 물리 시뮬레이션에 대한 설명으로 옳은 것은 무엇입니까?

- **A.** Physics data cannot be stored in USD / 물리 데이터는 USD에 저장할 수 없다
  - [오답 · 함정: 저장 불가] UsdPhysics 스키마로 질량·충돌·조인트를 기술할 수 있습니다.
- **B.** USD includes a built-in physics engine / USD에는 물리 엔진이 내장되어 있다
  - [오답 · 함정: 내장 엔진] USD 자체가 물리 시뮬레이션을 돌리지는 않습니다.
- **C.** USD stores data; engines simulate / USD는 기술하고 엔진이 실행한다 ✅
  - [정답] USD는 리지드 바디나 조인트를 기술하고, 물리 엔진이 그 데이터를 읽어 시뮬레이션합니다.
- **D.** Physics only works when saved as .usdz / .usdz로 저장해야만 물리가 동작한다
  - [오답 · 함정: 포맷 조건] 포맷은 동작과 관계없습니다. 실행은 런타임의 몫입니다.

<details><summary>종합 해설</summary>

정답: C. 데이터는 USD, 실행은 물리 엔진입니다.  
  
왜 그런가요?  
USD 파일에 질량, 리지드 바디, 조인트 범위를 적을 수 있지만 USD 자체가 물리 시뮬레이션을 돌리지는 않습니다. 런타임(물리 엔진)이 이 데이터를 읽어 수행합니다.  
  
기억 팁: 기록은 USD, 계산은 엔진.  
  
다시 볼 곳: 레슨 「표현 가능한 데이터 영역: 기술(description)과 실행(behavior)」 2단계 '조명, 스켈레톤, 물리', 3단계 '기술(description)과 실행(behavior)의 구분'

</details>

### Q-D1-182 · 1.4 · Intermediate · 분석 · doc-verified

An AR viewer shows a robot perfectly but ignores its rigid-body settings. A manager calls the USD export 'broken'. What is the better diagnosis?

> AR 뷰어가 로봇을 완벽하게 보여 주지만 리지드 바디 설정은 무시합니다. 관리자는 USD 내보내기가 '고장'이라고 합니다. 더 나은 진단은 무엇입니까?

- **A.** Viewer lacks a physics runtime / 뷰어에 그 물리를 실행할 런타임이 없다 ✅
  - [정답] 형상은 보이지만 물리 속성은 무시될 수 있습니다. 받는 쪽이 스키마를 이해하고 실행해야 같은 결과가 나옵니다.
- **B.** The export dropped all physics data / 내보내기가 물리 데이터를 모두 뺐다
  - [오답 · 함정: 데이터 누락] 형상만 보인다고 데이터가 빠진 것은 아닙니다. 받는 쪽이 무시했을 수 있습니다.
- **C.** Rigid bodies need a .usda file to work / 리지드 바디는 .usda 파일이어야 동작한다
  - [오답 · 함정: 포맷 조건] 포맷은 동작 여부를 정하지 않습니다. 실행은 받는 쪽 런타임이 정합니다.
- **D.** The robot must be flattened before AR / AR 전에 로봇을 평탄화해야 한다
  - [오답 · 함정: 평탄화] 평탄화는 레이어를 합칠 뿐입니다. 실행할 런타임을 만들어 주지 않습니다.

<details><summary>종합 해설</summary>

정답: A. 보이는 것과 실행되는 것은 다릅니다.  
  
왜 그런가요?  
'파일이 열린다 = 동작이 동일하다'가 아닙니다. 형상은 보이지만 물리 속성은 무시될 수도 있으며, 같은 결과에는 해당 스키마를 이해하고 실행할 런타임이 필요합니다.  
  
기억 팁: 악보는 있어도 연주자가 없다.  
  
다시 볼 곳: 레슨 「표현 가능한 데이터 영역: 기술(description)과 실행(behavior)」 4단계 '다른 앱에서 같은 결과를 얻으려면'

</details>

### Q-D1-183 · 1.4 · Intermediate · 적용 · doc-verified

A simulation lead wants one USD asset to carry a gripper's visual mesh, its rubber material, and its friction-ready collision shape. Which domain pairing is correct?

> 시뮬레이션 리드가 USD 에셋 하나에 그리퍼의 시각 메시, 고무 재질, 마찰 계산용 충돌 형상을 담으려 합니다. 올바른 도메인 짝은 무엇입니까?

- **A.** Geom mesh, Shade look, Physics collision / 메시 Geom, 재질 Shade, 충돌 Physics ✅
  - [정답] 메시는 UsdGeom, 렌더 재질은 UsdShade, 충돌체는 UsdPhysics로 기술합니다.
- **B.** Geom mesh, Lux look, Skel collision / 메시 Geom, 재질 Lux, 충돌 Skel
  - [오답 · 함정: 도메인 혼동] UsdLux는 조명, UsdSkel은 스키닝입니다. 재질과 충돌을 다루지 않습니다.
- **C.** Physics mesh, Shade look, Geom collision / 메시 Physics, 재질 Shade, 충돌 Geom
  - [오답 · 함정: 역할 뒤바뀜] 메시와 충돌의 도메인이 서로 바뀌었습니다. 충돌체는 UsdPhysics입니다.
- **D.** Shade mesh, Geom look, Lux collision / 메시 Shade, 재질 Geom, 충돌 Lux
  - [오답 · 함정: 전부 뒤섞임] 세 영역의 도메인이 모두 어긋났습니다. 메시는 Geom, 재질은 Shade입니다.

<details><summary>종합 해설</summary>

정답: A. 형상 Geom, 재질 Shade, 충돌 Physics입니다.  
  
왜 그런가요?  
UsdGeom은 메시, UsdShade는 재질과 바인딩, UsdPhysics는 리지드 바디·충돌체·질량을 다룹니다. 한 에셋이 여러 도메인을 함께 씁니다.  
  
기억 팁: 보이는 모양·색·부딪힘을 각각.  
  
다시 볼 곳: 레슨 「표현 가능한 데이터 영역: 기술(description)과 실행(behavior)」 1단계 '스키마 도메인: USD가 표현하는 영역', 2단계 '조명, 스켈레톤, 물리'

</details>

### Q-D1-184 · 1.4 · Intermediate · 적용 · doc-verified

A team exports a robot with UsdPhysics data to another company. Before promising 'identical behavior', what should they confirm?

> 팀이 UsdPhysics 데이터가 있는 로봇을 다른 회사에 내보냅니다. '동작이 동일하다'고 약속하기 전에 무엇을 확인해야 합니까?

- **A.** That the layer is saved as binary / 레이어가 바이너리로 저장됐는지
  - [오답 · 함정: 포맷 조건] 포맷은 동작 동일성과 관계없습니다. 텍스트든 바이너리든 같은 내용입니다.
- **B.** That the file opens without errors / 파일이 오류 없이 열리는지
  - [오답 · 함정: 열림 = 동일] 열린다고 동작이 같지는 않습니다. 물리 속성은 무시될 수 있습니다.
- **C.** That every joint is a mesh attribute / 모든 조인트가 메시 어트리뷰트인지
  - [오답 · 함정: 메시 속성] 조인트는 별도 프림으로 기술해야 합니다. 그 반대입니다.
- **D.** That the receiver can run the schema / 받는 쪽이 스키마를 실행하는지 ✅
  - [정답] 같은 결과를 얻으려면 받는 쪽이 해당 스키마를 이해하고 그 동작을 실행할 런타임이 있어야 합니다.

<details><summary>종합 해설</summary>

정답: D. 받는 쪽의 스키마 지원과 런타임을 확인합니다.  
  
왜 그런가요?  
다른 애플리케이션에서 같은 결과를 얻으려면 (1) 해당 스키마를 이해하고 (2) 그 동작을 실행할 런타임이 있어야 합니다. 파일이 열리는 것만으로는 부족합니다.  
  
기억 팁: 보낼 땐 받는 쪽 연주자를 확인.  
  
다시 볼 곳: 레슨 「표현 가능한 데이터 영역: 기술(description)과 실행(behavior)」 4단계 '다른 앱에서 같은 결과를 얻으려면'

</details>

### Q-D1-185 · 1.4 · Intermediate · 분석 · doc-verified

A reviewer finds a robot where each joint's limits were written as custom attributes on the arm meshes. Why is this a problem for interchange?

> 리뷰어가 각 조인트의 한계를 팔 메시의 커스텀 어트리뷰트로 적은 로봇을 발견했습니다. 교환 관점에서 왜 문제입니까?

- **A.** Joints must be stored in .usdz files / 조인트는 .usdz에 저장해야 한다
  - [오답 · 함정: 포맷 조건] 포맷은 표현 방식과 관계없습니다. 문제는 조인트를 메시에 적은 것입니다.
- **B.** Mesh attributes cannot hold numbers / 메시 어트리뷰트는 숫자를 담을 수 없다
  - [오답 · 함정: 숫자 불가] 어트리뷰트는 숫자를 담을 수 있습니다. 문제는 표준 표현이 아니라는 점입니다.
- **C.** Tools expect separate joint prims / 툴들은 별도 조인트 프림을 기대한다 ✅
  - [정답] 표준 표현은 별도의 조인트 프림과 physics:body0/body1 릴레이션십입니다. 메시 속성은 다른 툴이 조인트로 이해하지 못합니다.
- **D.** Custom attributes make the file read-only / 커스텀 어트리뷰트는 파일을 읽기 전용으로 만든다
  - [오답 · 함정: 읽기 전용] 어트리뷰트 추가는 편집 가능 여부를 바꾸지 않습니다.

<details><summary>종합 해설</summary>

정답: C. 조인트는 별도 프림으로 표현해야 다른 툴이 이해합니다.  
  
왜 그런가요?  
조인트는 메시에 붙은 속성이 아니라 별도의 조인트 프림이며, 릴레이션십(physics:body0/body1)으로 두 바디를 연결합니다. 스키마를 이해하는 런타임이 이 표준 형태를 읽습니다.  
  
기억 팁: 조인트는 독립 부품.  
  
다시 볼 곳: 레슨 「표현 가능한 데이터 영역: 기술(description)과 실행(behavior)」 4단계 '다른 앱에서 같은 결과를 얻으려면', 5단계 '조인트는 별도 프림'

</details>

### Q-D1-186 · 1.4 · Beginner · 이해 · doc-verified

Which statement correctly contrasts UsdSkel joints with UsdPhysics joints?

> UsdSkel의 관절과 UsdPhysics의 조인트를 올바르게 대비한 설명은 무엇입니까?

- **A.** Skel deforms meshes; Physics links bodies / Skel은 메시 변형, Physics는 바디 연결 ✅
  - [정답] UsdSkel은 스켈레톤과 스키닝으로 메시를 변형하고, UsdPhysics 조인트는 두 리지드 바디의 물리 연결을 기술합니다.
- **B.** They are the same schema with two names / 같은 스키마를 두 이름으로 부른다
  - [오답 · 함정: 동일 개념] 둘은 다른 도메인입니다. 목적도 스키닝과 물리 연결로 다릅니다.
- **C.** Skel simulates; Physics only renders / Skel은 시뮬레이션, Physics는 렌더만
  - [오답 · 함정: 역할 뒤바뀜] 두 도메인 모두 기술만 합니다. 시뮬레이션은 런타임이 합니다.
- **D.** Physics deforms skin; Skel links bodies / Physics는 피부 변형, Skel은 바디 연결
  - [오답 · 함정: 정반대] 역할이 서로 뒤바뀌었습니다. 피부 변형은 Skel, 바디 연결은 Physics입니다.

<details><summary>종합 해설</summary>

정답: A. Skel은 스키닝, Physics는 물리 연결입니다.  
  
왜 그런가요?  
UsdSkel은 스켈레톤, 스키닝, 스켈레탈 애니메이션을 다루고, UsdPhysics는 리지드 바디, 충돌체, 질량, 조인트, 물리 씬을 다룹니다.  
  
기억 팁: 피부는 Skel, 경첩은 Physics.  
  
다시 볼 곳: 레슨 「표현 가능한 데이터 영역: 기술(description)과 실행(behavior)」 2단계 '조명, 스켈레톤, 물리'

</details>

### Q-D1-187 · 1.4 · Intermediate · 적용 · doc-verified

A sensor team wants USD to tell their own simulator where a lidar is mounted and how its motor joint rotates. What is USD's role?

> 센서 팀이 라이다가 장착된 위치와 모터 조인트의 회전 방식을 USD로 자기들 시뮬레이터에 알려 주려 합니다. USD의 역할은 무엇입니까?

- **A.** Replace the simulator's physics engine / 시뮬레이터의 물리 엔진을 대체한다
  - [오답 · 함정: 엔진 대체] USD는 엔진이 아니라 엔진이 읽는 데이터 형식입니다.
- **B.** Rotate the motor during playback / 재생 중에 모터를 직접 돌린다
  - [오답 · 함정: USD 실행] USD는 동작을 실행하지 않습니다. 회전 계산은 시뮬레이터가 합니다.
- **C.** Generate the lidar point data itself / 라이다 포인트 데이터를 직접 만든다
  - [오답 · 함정: 센서 실행] 센서 출력도 런타임이 계산합니다. USD는 구성을 적을 뿐입니다.
- **D.** Describe the setup the simulator runs / 시뮬레이터가 실행할 구성을 기술한다 ✅
  - [정답] USD는 위치와 조인트 구성을 기술하고, 그 시뮬레이터(런타임)가 데이터를 읽어 회전과 센서 동작을 수행합니다.

<details><summary>종합 해설</summary>

정답: D. USD는 기술, 시뮬레이터는 실행입니다.  
  
왜 그런가요?  
USD는 데이터를 기술할 뿐이고, 물리 시뮬레이션 같은 동작은 런타임이 읽어서 실행합니다. 시뮬레이터는 이 데이터를 읽어 수행하는 연주자입니다.  
  
기억 팁: USD = 설계도, 시뮬레이터 = 시공.  
  
다시 볼 곳: 레슨 「표현 가능한 데이터 영역: 기술(description)과 실행(behavior)」 3단계 '기술(description)과 실행(behavior)의 구분'

</details>

### Q-D1-188 · 1.4 · Advanced · 분석 · doc-verified

A script applies rigid-body and mass schemas to 500 crates and saves the layer. Reopening it in usdview, the crates sit still. The author files a bug against the export. What is the best response?

> 스크립트가 상자 500개에 리지드 바디와 질량 스키마를 적용하고 레이어를 저장했습니다. usdview로 다시 열어 보니 상자들이 가만히 있습니다. 작성자가 내보내기 버그로 보고합니다. 가장 알맞은 대응은 무엇입니까?

- **A.** Re-save the layer as .usdc to enable it / .usdc로 다시 저장해 물리를 켠다
  - [오답 · 함정: 포맷 = 실행] 포맷은 동작을 켜거나 끄지 않습니다. 실행은 런타임이 합니다.
- **B.** Not a bug; run it in a physics runtime / 버그가 아니다. 물리 런타임에서 실행한다 ✅
  - [정답] 스키마 적용은 데이터를 기술한 것입니다. 상자가 떨어지려면 물리 엔진 같은 런타임이 그 데이터를 읽어 실행해야 합니다.
- **C.** Add a time-sampled mass to start motion / 타임 샘플 질량을 넣어 움직임을 시작한다
  - [오답 · 함정: 값 = 동작] 질량을 시간에 따라 바꿔도 USD가 낙하를 계산하지 않습니다.
- **D.** Move the schemas onto a joint prim / 스키마를 조인트 프림으로 옮긴다
  - [오답 · 함정: 조인트 이동] 리지드 바디는 물체 프림에 적용합니다. 위치를 옮겨도 실행 문제는 그대로입니다.

<details><summary>종합 해설</summary>

정답: B. USD는 기술, 움직임은 런타임입니다.  
  
왜 그런가요?  
UsdPhysics는 리지드 바디, 충돌체, 질량을 기술하는 스키마이며, USD 자체가 물리 시뮬레이션을 돌리지는 않습니다. 시뮬레이션은 런타임(물리 엔진)이 이 데이터를 읽어 수행합니다.  
  
기억 팁: 적용 = 기록, 실행 아님.  
  
다시 볼 곳: 레슨 「표현 가능한 데이터 영역: 기술(description)과 실행(behavior)」 2단계 '조명, 스켈레톤, 물리', 3단계 '기술(description)과 실행(behavior)의 구분'

</details>

### Q-D1-189 · 1.4 · Advanced · 분석 · doc-verified

A team claims: 'Our gripper drops objects in Tool X but not in Tool Y, so the USD must contain two different physics setups.' Both tools load the same file. Which reasoning is sound?

> 팀이 '그리퍼가 Tool X에서는 물체를 떨어뜨리고 Tool Y에서는 아니니 USD에 물리 구성이 두 개 들어 있는 것'이라고 주장합니다. 두 툴은 같은 파일을 엽니다. 타당한 추론은 무엇입니까?

- **A.** One file, two runtimes may differ / 파일은 하나, 런타임 실행이 다를 수 있다 ✅
  - [정답] 같은 기술 데이터라도 각 툴의 런타임이 스키마를 다르게 지원·실행하면 동작이 달라질 수 있습니다.
- **B.** The file must hold two setups / 파일에 구성이 두 개 있어야 한다
  - [오답 · 함정: 파일이 원인] 같은 파일을 연다는 조건에서는 실행 쪽 차이를 먼저 의심해야 합니다.
- **C.** USD randomizes physics per tool / USD가 툴마다 물리를 무작위로 바꾼다
  - [오답 · 함정: USD 무작위] USD는 물리를 실행하지 않으므로 무작위로 바꾸지도 않습니다.
- **D.** Tool Y ignores geometry, not physics / Tool Y는 물리가 아니라 형상을 무시한다
  - [오답 · 함정: 형상 무시] 증상은 물리 동작 차이입니다. 형상 무시로 설명되지 않습니다.

<details><summary>종합 해설</summary>

정답: A. 같은 기술, 다른 실행입니다.  
  
왜 그런가요?  
USD는 데이터를 기술할 뿐이고 동작은 런타임이 읽어서 실행합니다. 같은 결과에는 해당 스키마를 이해하고 실행할 런타임이 필요하므로 툴마다 동작이 다를 수 있습니다.  
  
기억 팁: 같은 악보, 다른 연주.  
  
다시 볼 곳: 레슨 「표현 가능한 데이터 영역: 기술(description)과 실행(behavior)」 3단계 '기술(description)과 실행(behavior)의 구분', 4단계 '다른 앱에서 같은 결과를 얻으려면'

</details>

### Q-D1-190 · 1.5 · Beginner · 기억 · doc-verified

A new hire asks why every tool in the pipeline must agree on the same schemas. What role does a schema play in USD?

> 신입이 파이프라인의 모든 툴이 왜 같은 스키마에 합의해야 하는지 묻습니다. USD에서 스키마는 어떤 역할을 합니까?

- **A.** A temporary layer for viewer edits / 뷰어 편집용 임시 레이어
  - [오답 · 함정: 세션 레이어] 그것은 세션 레이어 설명입니다. 스키마는 의미의 설계도입니다.
- **B.** A file format for storing scene layers / 장면 레이어를 저장하는 파일 포맷
  - [오답 · 함정: 포맷과 혼동] 파일 포맷은 .usda/.usdc 같은 인코딩입니다. 스키마는 데이터의 의미를 정합니다.
- **C.** A list of layers in strength order / 강도 순서로 나열한 레이어 목록
  - [오답 · 함정: 레이어 스택] 그것은 레이어 스택 설명입니다. 스키마와 다릅니다.
- **D.** A blueprint giving data shared meaning / 데이터에 합의된 의미를 주는 설계도 ✅
  - [정답] 스키마는 USD 데이터에 의미를 부여하는 설계도이며, 모든 툴이 같은 스키마를 이해해야 같은 뜻으로 해석됩니다.

<details><summary>종합 해설</summary>

정답: D. 스키마 = 합의된 의미를 주는 설계도입니다.  
  
왜 그런가요?  
스키마는 USD 데이터에 의미를 부여하는 설계도입니다. 모든 소비자(툴)가 같은 스키마를 이해해야 데이터가 같은 뜻으로 해석됩니다.  
  
기억 팁: 스키마 = 모두가 합의한 사전.  
  
다시 볼 곳: 레슨 「스키마: 타입 스키마(IsA)와 API 스키마」 1단계 '스키마는 합의된 의미를 주는 설계도'

</details>

### Q-D1-191 · 1.5 · Beginner · 기억 · doc-verified

How many typed (IsA) schemas can a single prim have?

> 프림 하나가 가질 수 있는 타입(IsA) 스키마는 몇 개입니까?

- **A.** Up to two / 최대 둘
  - [오답 · 함정: 두 타입] 타입을 두 개 가질 수는 없습니다. 기능을 더하려면 API 스키마를 씁니다.
- **B.** Exactly one / 하나뿐 ✅
  - [정답] 프림은 하나의 타입만 가집니다. 기능을 더하려면 타입 대신 API 스키마를 여러 개 적용합니다.
- **C.** As many as needed / 필요한 만큼
  - [오답 · 함정: 무제한] 여러 개 적용할 수 있는 것은 API 스키마입니다. 타입은 하나입니다.
- **D.** None; only APIs / 없음. API만
  - [오답 · 함정: 타입 없음] 타입 스키마는 def Mesh처럼 프림의 타입 이름이 됩니다. API만 있는 것이 아닙니다.

<details><summary>종합 해설</summary>

정답: B. 타입 스키마는 프림마다 하나입니다.  
  
왜 그런가요?  
타입 스키마는 프림이 '무엇인지'를 정의하며 프림은 하나의 타입만 가집니다. API 스키마는 여러 개를 함께 적용할 수 있습니다.  
  
기억 팁: 직업은 하나, 자격증은 여럿.  
  
다시 볼 곳: 레슨 「스키마: 타입 스키마(IsA)와 API 스키마」 2단계 '타입 스키마(Typed / IsA): 프림이 무엇인지'

</details>

### Q-D1-192 · 1.5 · Beginner · 이해 · doc-verified

In the 'job and licenses' analogy, what does an API schema correspond to?

> '직업과 자격증' 비유에서 API 스키마는 무엇에 해당합니까?

- **A.** The company the person works for / 그 사람이 일하는 회사
  - [오답 · 함정: 회사 = 레이어] 비유에 없는 요소입니다. 스키마의 구조와 맞지 않습니다.
- **B.** The single job a person holds / 사람이 가진 하나뿐인 직업
  - [오답 · 함정: 직업 = API] 직업은 타입 스키마에 해당합니다. API 스키마가 아닙니다.
- **C.** A license added to the same job / 같은 직업에 더하는 자격증 ✅
  - [정답] 자격증을 더 따도 직업은 그대로이듯, API 스키마는 타입을 바꾸지 않고 기능을 덧붙입니다.
- **D.** A job that replaces the old job / 예전 직업을 대신하는 새 직업
  - [오답 · 함정: 타입 교체] API 스키마는 타입을 바꾸지 않습니다. 교체가 아니라 추가입니다.

<details><summary>종합 해설</summary>

정답: C. API 스키마 = 자격증, 타입 스키마 = 직업입니다.  
  
왜 그런가요?  
타입 스키마는 직업, API 스키마는 자격증입니다. API 스키마는 프림의 타입을 바꾸지 않고 기능(프로퍼티 묶음)을 추가합니다.  
  
기억 팁: 자격증은 직업을 바꾸지 않는다.  
  
다시 볼 곳: 레슨 「스키마: 타입 스키마(IsA)와 API 스키마」 4단계 'API 스키마: 타입을 바꾸지 않고 기능 추가'

</details>

### Q-D1-193 · 1.5 · Beginner · 이해 · doc-verified

A Cube prim has no authored size. What does reading its size return, and why?

> Cube 프림에 size가 작성되어 있지 않습니다. size를 읽으면 무엇이 나오고 그 이유는 무엇입니까?

- **A.** 2, the schema's fallback value / 스키마 폴백 값인 2 ✅
  - [정답] 타입 스키마는 값이 없을 때 쓸 폴백 값을 정의하며, Cube의 size 폴백 값은 2입니다.
- **B.** None, because nothing was written / 아무것도 안 적었으니 None
  - [오답 · 함정: 작성 = 값] 작성된 값이 없어도 스키마 폴백 값이 돌아옵니다.
- **C.** 0, the default for every number / 모든 숫자의 기본값인 0
  - [오답 · 함정: 숫자 기본값] 폴백 값은 스키마마다 정합니다. Cube size는 0이 아니라 2입니다.
- **D.** 1, the size of a unit cube / 단위 정육면체 크기인 1
  - [오답 · 함정: 단위 정육면체] Cube size의 폴백 값은 1이 아니라 2입니다.

<details><summary>종합 해설</summary>

정답: A. 작성 값이 없으면 스키마 폴백 값이 나옵니다.  
  
왜 그런가요?  
타입 스키마는 어떤 프로퍼티가 있고 값이 없을 때 쓸 폴백(fallback) 값이 무엇인지 정의합니다. Cube의 size 폴백 값은 2라서 Get()은 2를 돌려줍니다.  
  
기억 팁: 안 적으면 설계도 기본값.  
  
다시 볼 곳: 레슨 「스키마: 타입 스키마(IsA)와 API 스키마」 3단계 '폴백(fallback) 값'

</details>

### Q-D1-194 · 1.5 · Beginner · 이해 · doc-verified

What happens to a Mesh prim's type when PhysicsCollisionAPI is applied to it?

> Mesh 프림에 PhysicsCollisionAPI를 적용하면 프림 타입은 어떻게 됩니까?

- **A.** It becomes Mesh+Collision / Mesh+Collision이 된다
  - [오답 · 함정: 타입 합성] 타입 이름이 합쳐지지 않습니다. 타입은 Mesh 하나입니다.
- **B.** It becomes Collision / Collision이 된다
  - [오답 · 함정: 타입 교체] API 스키마를 적용하면 타입이 바뀐다는 것은 흔한 오해입니다.
- **C.** It stays Mesh / Mesh 그대로다 ✅
  - [정답] API 스키마는 프림의 타입을 바꾸지 않고 기능만 추가합니다. 그래서 메시이면서 충돌체가 됩니다.
- **D.** It loses its type name / 타입 이름을 잃는다
  - [오답 · 함정: 타입 소실] 타입 이름은 그대로 남습니다. 기능이 추가될 뿐입니다.

<details><summary>종합 해설</summary>

정답: C. API 스키마는 타입을 바꾸지 않습니다.  
  
왜 그런가요?  
API 스키마는 프림의 타입을 바꾸지 않고 기능(프로퍼티 묶음)을 추가합니다. 메시이면서 동시에 리지드 바디이자 충돌체가 될 수 있는 이유입니다.  
  
기억 팁: 자격증을 따도 직업은 그대로.  
  
다시 볼 곳: 레슨 「스키마: 타입 스키마(IsA)와 API 스키마」 4단계 'API 스키마: 타입을 바꾸지 않고 기능 추가'

</details>

### Q-D1-195 · 1.5 · Beginner · 기억 · doc-verified

A prim's metadata reads apiSchemas = ["PhysicsRigidBodyAPI", "CollectionAPI:lidar", "MaterialBindingAPI"]. Which entry is a multiple-apply schema?

> 프림 메타데이터가 apiSchemas = ["PhysicsRigidBodyAPI", "CollectionAPI:lidar", "MaterialBindingAPI"]입니다. 다중 적용 스키마인 항목은 무엇입니까?

- **A.** None; all are single-apply / 없음. 모두 단일 적용이다
  - [오답 · 함정: 모두 단일] CollectionAPI:lidar처럼 콜론 뒤 인스턴스 이름이 붙은 항목은 다중 적용입니다.
- **B.** PhysicsRigidBodyAPI
  - [오답 · 함정: 단일 적용] PhysicsRigidBodyAPI는 한 번만 적용하는 단일 적용 API입니다.
- **C.** MaterialBindingAPI
  - [오답 · 함정: 단일 적용] MaterialBindingAPI도 단일 적용 API입니다. 인스턴스 이름이 없습니다.
- **D.** CollectionAPI:lidar ✅
  - [정답] CollectionAPI는 다중 적용 API라 :lidar처럼 인스턴스 이름을 붙여 여러 번 적용할 수 있습니다.

<details><summary>종합 해설</summary>

정답: D. 이름을 붙여 여러 번 = 다중 적용입니다.  
  
왜 그런가요?  
단일 적용 API는 한 번만 적용합니다(PhysicsRigidBodyAPI, PhysicsCollisionAPI, MaterialBindingAPI). 다중 적용 API는 인스턴스 이름을 붙여 여러 번 적용합니다(CollectionAPI:lidar 등).  
  
기억 팁: 콜론 뒤 이름 = 다중 적용.  
  
다시 볼 곳: 레슨 「스키마: 타입 스키마(IsA)와 API 스키마」 5단계 '단일 적용과 다중 적용'

</details>

### Q-D1-196 · 1.5 · Intermediate · 분석 · doc-verified

A partner's tool does not know a custom schema your team uses. A colleague suggests converting the file from .usda to .usdc 'so the meaning carries over'. Why will this not help?

> 협력사 툴이 우리 팀이 쓰는 커스텀 스키마를 모릅니다. 동료가 '의미가 전달되도록' 파일을 .usda에서 .usdc로 바꾸자고 합니다. 왜 도움이 안 됩니까?

- **A.** Only .usdz can transfer schema meaning / .usdz만 스키마 의미를 전달한다
  - [오답 · 함정: usdz = 의미] 패키지로 묶어도 받는 쪽이 스키마를 모르면 의미는 전달되지 않습니다.
- **B.** Binary files cannot hold custom schemas / 바이너리 파일은 커스텀 스키마를 담지 못한다
  - [오답 · 함정: 바이너리 제한] 바이너리도 같은 내용을 담습니다. 문제는 받는 쪽의 이해입니다.
- **C.** It would help; .usdc carries schemas / 도움이 된다. .usdc는 스키마를 실어 나른다
  - [오답 · 함정: 포맷 = 의미] 포맷 변환으로 소비자가 모르는 의미를 전달할 수 있다는 것은 오해입니다.
- **D.** Encoding changes do not add meaning / 인코딩 변경은 의미를 더하지 않는다 ✅
  - [정답] 스키마의 의미는 소비자가 그 스키마를 이해해야 전달됩니다. 인코딩을 바꾼다고 없던 의미가 생기지 않습니다.

<details><summary>종합 해설</summary>

정답: D. 의미는 포맷이 아니라 소비자의 이해에서 나옵니다.  
  
왜 그런가요?  
모든 소비자(툴)가 같은 스키마를 이해해야 데이터가 같은 뜻으로 해석됩니다. 파일을 usda에서 usdc로 바꾸는 것처럼 인코딩을 바꾼다고 해서 없던 의미가 생기지는 않습니다.  
  
기억 팁: 번역은 제본이 아니라 사전이 한다.  
  
다시 볼 곳: 레슨 「스키마: 타입 스키마(IsA)와 API 스키마」 1단계 '스키마는 합의된 의미를 주는 설계도'

</details>

### Q-D1-197 · 1.5 · Intermediate · 적용 · doc-verified

A robot link must be a visible mesh, a rigid body, and a collider at the same time. How should it be modeled?

> 로봇 링크가 보이는 메시이면서 리지드 바디이자 충돌체여야 합니다. 어떻게 모델링해야 합니까?

- **A.** Mesh type + RigidBody, Collision APIs / Mesh 타입 + 물리 API 둘 ✅
  - [정답] 타입은 Mesh 하나로 두고, 리지드 바디와 충돌 기능은 API 스키마로 추가합니다.
- **B.** Three prims with three different types / 타입이 다른 프림 세 개로 나눈다
  - [오답 · 함정: 타입마다 프림] 한 프림에 API를 더하면 됩니다. 프림을 셋으로 쪼갤 필요가 없습니다.
- **C.** One prim with three typed schemas / 타입 스키마 세 개를 가진 프림 하나
  - [오답 · 함정: 다중 타입] 프림은 하나의 타입만 가집니다. 타입을 셋 줄 수 없습니다.
- **D.** A RigidBody type with a Mesh API / RigidBody 타입 + Mesh API
  - [오답 · 함정: 역할 뒤바뀜] Mesh가 타입이고 리지드 바디는 API입니다. 역할이 뒤바뀌었습니다.

<details><summary>종합 해설</summary>

정답: A. 타입 하나 + API 여러 개로 모델링합니다.  
  
왜 그런가요?  
API 스키마는 프림의 타입을 바꾸지 않고 기능을 추가합니다. 메시이면서 동시에 리지드 바디이자 충돌체가 될 수 있는 이유입니다.  
  
기억 팁: 직업 하나에 자격증 둘.  
  
다시 볼 곳: 레슨 「스키마: 타입 스키마(IsA)와 API 스키마」 2단계 '타입 스키마(Typed / IsA): 프림이 무엇인지', 4단계 'API 스키마: 타입을 바꾸지 않고 기능 추가'

</details>

### Q-D1-198 · 1.5 · Beginner · 이해 · doc-verified

How is an API schema recorded on a prim in a .usda file?

> .usda 파일에서 API 스키마는 프림에 어떻게 기록됩니까?

- **A.** As a variant set listing the APIs / API를 나열한 배리언트 세트로
  - [오답 · 함정: 배리언트] 배리언트는 대안 선택용입니다. API 적용 기록과 관계없습니다.
- **B.** As a second def type on the prim / 프림의 두 번째 def 타입으로
  - [오답 · 함정: 두 번째 타입] 프림은 타입이 하나뿐입니다. API는 타입으로 적지 않습니다.
- **C.** As a child prim named after the API / API 이름을 딴 자식 프림으로
  - [오답 · 함정: 자식 프림] API는 자식 프림을 만들지 않습니다. 같은 프림의 메타데이터에 적힙니다.
- **D.** As apiSchemas metadata on the prim / apiSchemas 메타데이터로 ✅
  - [정답] API 스키마는 prepend apiSchemas = ["PhysicsRigidBodyAPI"]처럼 메타데이터로 적용됩니다.

<details><summary>종합 해설</summary>

정답: D. API 스키마는 apiSchemas 메타데이터로 기록됩니다.  
  
왜 그런가요?  
API 스키마는 프림의 타입을 바꾸지 않고 기능을 추가하며, prepend apiSchemas = ["PhysicsRigidBodyAPI"]처럼 메타데이터로 적용됩니다.  
  
기억 팁: apiSchemas = 자격증 목록.  
  
다시 볼 곳: 레슨 「스키마: 타입 스키마(IsA)와 API 스키마」 4단계 'API 스키마: 타입을 바꾸지 않고 기능 추가'

</details>

### Q-D1-199 · 1.5 · Intermediate · 적용 · doc-verified

A sensor team needs two separate object groups on one prim: one for lidar visibility and one for camera visibility. Which approach fits the schema rules?

> 센서 팀이 한 프림에 라이다용 대상 묶음과 카메라용 대상 묶음을 따로 두려 합니다. 스키마 규칙에 맞는 방법은 무엇입니까?

- **A.** Apply CollectionAPI once without a name / CollectionAPI를 이름 없이 한 번 적용
  - [오답 · 함정: 이름 생략] 다중 적용 스키마를 단일 적용처럼 이름 없이 적용하려는 것은 흔한 실수입니다.
- **B.** Apply CollectionAPI twice with two names / CollectionAPI를 이름 둘로 두 번 적용 ✅
  - [정답] CollectionAPI는 다중 적용 API라 :lidar, :camera처럼 인스턴스 이름을 붙여 여러 번 적용합니다.
- **C.** Change the prim type to Collection / 프림 타입을 Collection으로 바꾼다
  - [오답 · 함정: 타입 교체] 묶음 기능은 API로 추가합니다. 타입을 바꿀 필요가 없습니다.
- **D.** Apply PhysicsCollisionAPI twice / PhysicsCollisionAPI를 두 번 적용
  - [오답 · 함정: 단일 적용 반복] PhysicsCollisionAPI는 단일 적용 API이고 목적도 충돌입니다.

<details><summary>종합 해설</summary>

정답: B. 다중 적용 API는 이름을 붙여 여러 번 적용합니다.  
  
왜 그런가요?  
다중 적용(multiple-apply) API는 인스턴스 이름을 붙여 여러 번 적용합니다(CollectionAPI:visible, CollectionAPI:lidar 등). 이름이 각 적용을 구분합니다.  
  
기억 팁: 같은 자격증도 분야 이름을 붙이면 둘.  
  
다시 볼 곳: 레슨 「스키마: 타입 스키마(IsA)와 API 스키마」 5단계 '단일 적용과 다중 적용'

</details>

### Q-D1-200 · 1.5 · Intermediate · 분석 · doc-verified

A script calls UsdGeom.Cube.Define(stage, "/Crate") and later UsdGeom.Xform.Define(stage, "/Crate"). A reviewer asks whether /Crate is now 'both a Cube and an Xform'. What is correct?

> 스크립트가 UsdGeom.Cube.Define(stage, "/Crate")를 호출한 뒤 UsdGeom.Xform.Define(stage, "/Crate")를 호출합니다. 리뷰어가 /Crate가 이제 'Cube이자 Xform'인지 묻습니다. 맞는 것은 무엇입니까?

- **A.** No; it stays Cube, the first Define wins / 아니다. 첫 Define이 이겨 Cube로 남는다
  - [오답 · 함정: 첫 정의 우선] 같은 레이어에서 나중 Define이 타입을 다시 적습니다.
- **B.** Yes; it now has two typed schemas / 그렇다. 타입 스키마가 둘이 된다
  - [오답 · 함정: 다중 타입] 프림은 하나의 타입만 가집니다. 두 타입을 동시에 갖지 않습니다.
- **C.** No; the second Define raises an error / 아니다. 두 번째 Define은 오류가 난다
  - [오답 · 함정: 오류] 같은 경로에 Define을 다시 호출해도 오류 없이 타입이 정해집니다.
- **D.** No; its one type is now Xform / 아니다. 하나뿐인 타입이 Xform이 된다 ✅
  - [정답] Define()은 그 경로에 그 타입의 프림을 정의합니다. 프림은 하나의 타입만 가지므로 마지막 Define이 타입을 정합니다.

<details><summary>종합 해설</summary>

정답: D. 타입은 하나이며 마지막 Define이 정합니다.  
  
왜 그런가요?  
Python에서는 스키마 클래스의 Define()으로 그 경로에 그 타입의 프림을 정의합니다. 프림은 하나의 타입만 가지므로 Cube이자 Xform일 수 없습니다.  
  
기억 팁: 직업은 바꿀 수 있어도 둘을 동시에 가질 수는 없다.  
  
다시 볼 곳: 레슨 「스키마: 타입 스키마(IsA)와 API 스키마」 2단계 '타입 스키마(Typed / IsA): 프림이 무엇인지'

</details>

### Q-D1-201 · 1.5 · Advanced · 분석 · 심화 · code-verified

What does this code print?

> 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, UsdGeom
stage = Usd.Stage.CreateInMemory()
crate = UsdGeom.Cube.Define(stage, "/Crate")
size = crate.GetSizeAttr()
print(size.Get(), size.HasAuthoredValue())
```

- **A.** None False
  - [오답 · 함정: 작성 = 값] 작성된 값이 없어도 스키마 폴백 값이 돌아옵니다. None이 아닙니다.
- **B.** 2.0 False ✅
  - [정답] 작성한 값은 없지만 Cube 스키마의 size 폴백 값 2가 돌아옵니다. HasAuthoredValue()는 작성 여부라 False입니다.
- **C.** 2.0 True
  - [오답 · 함정: 폴백 = 작성] 폴백 값은 스키마가 주는 것이지 레이어에 작성된 값이 아닙니다.
- **D.** 1.0 False
  - [오답 · 함정: 단위 크기] Cube size의 폴백 값은 2입니다. 1이 아닙니다.

<details><summary>종합 해설</summary>

정답: B. 폴백 값은 나오지만 작성된 값은 아닙니다.  
  
왜 그런가요?  
타입 스키마는 값이 없을 때 쓸 폴백(fallback) 값을 정의합니다. Cube의 size 폴백 값은 2이며, 아무도 size를 작성하지 않았다면 Get()은 2를 돌려줍니다.  
  
기억 팁: 설계도 기본값 ≠ 적은 값.  
  
다시 볼 곳: 레슨 「스키마: 타입 스키마(IsA)와 API 스키마」 3단계 '폴백(fallback) 값'

</details>

### Q-D1-202 · 1.5 · Advanced · 분석 · 심화 · code-verified

What does this code print?

> 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, UsdGeom
stage = Usd.Stage.CreateInMemory()
prim = UsdGeom.Cube.Define(stage, "/Target").GetPrim()
Usd.CollectionAPI.Apply(prim, "visible")
Usd.CollectionAPI.Apply(prim, "lidar")
print(prim.GetAppliedSchemas())
```

- **A.** ['CollectionAPI']
  - [오답 · 함정: 이름 생략] 다중 적용 API는 인스턴스 이름과 함께 기록됩니다. 이름 없이 하나로 합쳐지지 않습니다.
- **B.** ['CollectionAPI:visible', 'CollectionAPI:lidar'] ✅
  - [정답] 다중 적용 API는 인스턴스 이름을 붙여 두 번 적용되며, 각각 이름이 붙은 항목으로 목록에 기록됩니다.
- **C.** ['CollectionAPI:lidar']
  - [오답 · 함정: 마지막만 남음] 두 번째 적용이 첫 번째를 지우지 않습니다. 두 이름이 모두 남습니다.
- **D.** ['Cube', 'CollectionAPI:visible', 'CollectionAPI:lidar']
  - [오답 · 함정: 타입 포함] Cube는 타입 이름입니다. 적용된 API 스키마 목록에는 들어가지 않습니다.

<details><summary>종합 해설</summary>

정답: B. 다중 적용은 이름별로 따로 기록됩니다.  
  
왜 그런가요?  
다중 적용(multiple-apply) API는 인스턴스 이름을 붙여 여러 번 적용합니다. prim.GetAppliedSchemas()는 적용된 API 스키마 목록을 돌려주므로 두 이름이 모두 나옵니다.  
  
기억 팁: 콜론 뒤 이름마다 한 줄.  
  
다시 볼 곳: 레슨 「스키마: 타입 스키마(IsA)와 API 스키마」 5단계 '단일 적용과 다중 적용', 6단계 '코드로 확인하기'

</details>

### Q-D1-203 · 1.5 · Advanced · 분석 · doc-verified

A pipeline validator rejects assets whose GetTypeName() changed after a physics setup step. The physics step only applies RigidBody and Collision APIs. Should the validator ever fire for that step?

> 파이프라인 검사기가 물리 설정 단계 뒤 GetTypeName()이 바뀐 에셋을 거부합니다. 물리 단계는 RigidBody와 Collision API만 적용합니다. 그 단계 때문에 검사기가 작동할 일이 있습니까?

- **A.** No; APIs never change the type / 없다. API 적용은 타입을 바꾸지 않는다 ✅
  - [정답] API 스키마를 적용해도 타입 이름은 바뀌지 않으므로, 그 단계만으로는 GetTypeName()이 달라질 수 없습니다.
- **B.** Yes; RigidBodyAPI retypes the prim / 있다. RigidBodyAPI가 타입을 바꾼다
  - [오답 · 함정: 타입 교체] API 스키마는 타입을 바꾸지 않습니다. 리지드 바디도 기능 추가입니다.
- **C.** Yes; two APIs merge into a new type / 있다. API 두 개가 새 타입으로 합쳐진다
  - [오답 · 함정: 타입 합성] API는 apiSchemas 목록에 쌓일 뿐 새 타입을 만들지 않습니다.
- **D.** Only if the layer is saved as .usdc / .usdc로 저장할 때만 있다
  - [오답 · 함정: 포맷 조건] 포맷은 타입 이름에 영향을 주지 않습니다. 저장 방식과 타입은 별개입니다.

<details><summary>종합 해설</summary>

정답: A. API 적용 단계는 타입 이름을 바꾸지 않습니다.  
  
왜 그런가요?  
prim.GetTypeName()은 타입 이름을, prim.GetAppliedSchemas()는 적용된 API 스키마 목록을 돌려줍니다. API 스키마를 적용해도 타입 이름은 바뀌지 않습니다.  
  
기억 팁: 자격증 추가는 직업란을 건드리지 않는다.  
  
다시 볼 곳: 레슨 「스키마: 타입 스키마(IsA)와 API 스키마」 6단계 '코드로 확인하기'

</details>

### Q-D1-204 · 1.5 · Beginner · 기억 · doc-verified

A study card lists 'fallback value' under exam English. Which meaning belongs on the back of the card?

> 학습 카드의 시험 영어 칸에 'fallback value'가 있습니다. 카드 뒷면에 적을 뜻은 무엇입니까?

- **A.** The previous value before an edit / 마지막 편집 직전에 있던 이전 값
  - [오답 · 함정: 되돌리기] 편집 기록과 관계없습니다. 스키마에 정의된 값입니다.
- **B.** The value in the weakest layer / 레이어 스택에서 가장 약한 레이어의 값
  - [오답 · 함정: 약한 레이어] 약한 레이어의 값은 작성된 오피니언입니다. 폴백은 스키마가 줍니다.
- **C.** Schema value when none is authored / 값이 없을 때 스키마가 주는 값 ✅
  - [정답] fallback value는 값이 작성되지 않았을 때 스키마가 제공하는 기본값입니다.
- **D.** A value restored from a backup file / 자동 백업 파일에서 복원한 값
  - [오답 · 함정: 백업] 파일 백업과 관계없습니다. 작성 값이 없을 때 쓰는 스키마 값입니다.

<details><summary>종합 해설</summary>

정답: C. fallback = 작성 값이 없을 때 스키마 기본값입니다.  
  
왜 그런가요?  
타입 스키마는 어떤 프로퍼티가 있고 값이 없을 때 쓸 폴백(fallback) 값이 무엇인지 정의합니다. 예를 들어 Cube의 size 폴백 값은 2입니다.  
  
기억 팁: fall back = 기댈 곳.  
  
다시 볼 곳: 레슨 「스키마: 타입 스키마(IsA)와 API 스키마」 3단계 '폴백(fallback) 값'

</details>

### Q-D1-205 · 1.5 · Beginner · 이해 · doc-verified

Which line in a .usda file states a prim's typed schema?

> .usda 파일에서 프림의 타입 스키마를 나타내는 줄은 무엇입니까?

- **A.** rel material:binding
  - [오답 · 함정: 릴레이션십] 재질 연결 릴레이션십입니다. 타입을 정하지 않습니다.
- **B.** prepend apiSchemas = ["MeshAPI"]
  - [오답 · 함정: API = 타입] apiSchemas는 API 스키마 목록입니다. 타입은 def 뒤에 적습니다.
- **C.** float size = 2
  - [오답 · 함정: 프로퍼티] 이것은 어트리뷰트 값입니다. 프림의 타입이 아닙니다.
- **D.** def Mesh "Body" ✅
  - [정답] def 뒤의 Mesh가 타입 이름입니다. 타입 스키마는 프림이 무엇인지를 정의합니다.

<details><summary>종합 해설</summary>

정답: D. def 뒤의 이름이 타입 스키마입니다.  
  
왜 그런가요?  
타입 스키마는 프림이 '무엇인지'를 정의하며, def Mesh, def Xform, def Camera처럼 프림의 타입 이름이 됩니다.  
  
기억 팁: def 바로 뒤 = 직업명.  
  
다시 볼 곳: 레슨 「스키마: 타입 스키마(IsA)와 API 스키마」 2단계 '타입 스키마(Typed / IsA): 프림이 무엇인지'

</details>

### Q-D1-206 · 1.5 · Beginner · 기억 · doc-verified

Which of these is a single-apply API schema?

> 다음 중 단일 적용 API 스키마는 무엇입니까?

- **A.** CollectionAPI:lidar
  - [오답 · 함정: 다중 적용] 인스턴스 이름이 붙은 CollectionAPI는 다중 적용 API입니다.
- **B.** MaterialBindingAPI ✅
  - [정답] MaterialBindingAPI는 한 번만 적용하는 단일 적용 API입니다.
- **C.** CollectionAPI:visible
  - [오답 · 함정: 다중 적용] 이것도 이름을 붙여 여러 번 적용하는 다중 적용 API입니다.
- **D.** Mesh as a type name / Mesh 타입 이름
  - [오답 · 함정: 타입 스키마] Mesh는 타입 스키마입니다. API 스키마가 아닙니다.

<details><summary>종합 해설</summary>

정답: B. MaterialBindingAPI는 단일 적용입니다.  
  
왜 그런가요?  
단일 적용(single-apply) API는 한 번만 적용합니다(PhysicsRigidBodyAPI, PhysicsCollisionAPI, MaterialBindingAPI). 다중 적용 API는 이름을 붙여 여러 번 적용합니다.  
  
기억 팁: 이름 없이 한 번 = 단일.  
  
다시 볼 곳: 레슨 「스키마: 타입 스키마(IsA)와 API 스키마」 5단계 '단일 적용과 다중 적용'

</details>

### Q-D1-207 · 1.5 · Beginner · 이해 · doc-verified

Why can a Camera prim never also be a Mesh prim?

> Camera 프림이 동시에 Mesh 프림일 수 없는 이유는 무엇입니까?

- **A.** A prim has only one type / 프림은 타입을 하나만 가진다 ✅
  - [정답] Camera와 Mesh는 둘 다 타입 스키마인데, 프림은 하나의 타입만 가집니다.
- **B.** Cameras cannot hold any properties / 카메라는 프로퍼티를 가질 수 없다
  - [오답 · 함정: 프로퍼티 없음] 카메라도 프로퍼티를 가집니다. 이유는 타입이 하나뿐이라는 점입니다.
- **C.** Meshes must be saved as binary / 메시는 바이너리로 저장해야 한다
  - [오답 · 함정: 포맷 조건] 포맷은 타입과 관계없습니다. 저장 방식은 프림의 정체를 정하지 않습니다.
- **D.** Cameras are only API schemas / 카메라는 API 스키마일 뿐이다
  - [오답 · 함정: 카메라 = API] Camera는 def Camera로 쓰는 타입 스키마입니다.

<details><summary>종합 해설</summary>

정답: A. 타입은 하나뿐이라 둘 다일 수 없습니다.  
  
왜 그런가요?  
타입 스키마는 프림이 '무엇인지'를 정의하며 def Mesh, def Camera처럼 프림의 타입 이름이 됩니다. 프림은 하나의 타입만 가집니다.  
  
기억 팁: 직업은 하나.  
  
다시 볼 곳: 레슨 「스키마: 타입 스키마(IsA)와 API 스키마」 2단계 '타입 스키마(Typed / IsA): 프림이 무엇인지'

</details>

### Q-D1-208 · 1.5 · Beginner · 이해 · doc-verified

A rigging script must create a camera prim at /Rig/Cam, where nothing exists yet. Which call creates it with the Camera type in one step?

> 리깅 스크립트가 아직 아무것도 없는 /Rig/Cam에 카메라 프림을 만들어야 합니다. Camera 타입으로 한 번에 만드는 호출은 무엇입니까?

- **A.** UsdGeom.Camera.Get(stage, "/Rig/Cam")
  - [오답 · 함정: Get = 생성] Get은 이미 있는 프림을 스키마로 감쌀 뿐입니다. 새 프림을 만들지 않습니다.
- **B.** stage.GetPrimAtPath("/Rig/Cam")
  - [오답 · 함정: 조회 = 생성] GetPrimAtPath는 있는 프림을 찾을 뿐입니다. 없으면 만들지 않고 유효하지 않은 프림을 돌려줍니다.
- **C.** UsdGeom.Camera.Define(stage, "/Rig/Cam") ✅
  - [정답] Define()은 그 경로에 그 타입의 프림을 정의하며, 없으면 새로 만듭니다.
- **D.** stage.OverridePrim("/Rig/Cam")
  - [오답 · 함정: over = 정의] OverridePrim은 타입 없는 over를 만듭니다. Camera 타입이 정해지지 않습니다.

<details><summary>종합 해설</summary>

정답: C. Define은 그 경로에 그 타입 프림을 정의합니다.  
  
왜 그런가요?  
Python에서는 UsdGeom.Cube.Define(stage, "/Box")처럼 스키마 클래스의 Define()으로 그 경로에 그 타입의 프림을 정의합니다(없으면 새로 만듭니다).  
  
기억 팁: Define = 그 자리에 그 직업으로 등록.  
  
다시 볼 곳: 레슨 「스키마: 타입 스키마(IsA)와 API 스키마」 2단계 '타입 스키마(Typed / IsA): 프림이 무엇인지'

</details>

### Q-D1-209 · 1.5 · Intermediate · 분석 · doc-verified

Two tools read the same prim with apiSchemas = ["ConveyorSpeedAPI"], a custom schema. Tool A shipped with that schema; Tool B did not. What is the most likely result?

> 두 툴이 커스텀 스키마 apiSchemas = ["ConveyorSpeedAPI"]가 있는 같은 프림을 읽습니다. Tool A는 그 스키마를 갖고 있고 Tool B는 없습니다. 가장 가능성 높은 결과는 무엇입니까?

- **A.** Tool B converts it into a typed schema / Tool B가 타입 스키마로 바꾼다
  - [오답 · 함정: 자동 변환] 툴이 모르는 API를 타입으로 바꾸지 않습니다. 그 의미를 해석하지 못할 뿐입니다.
- **B.** Both interpret it identically / 두 툴이 똑같이 해석한다
  - [오답 · 함정: 파일 = 의미] 파일이 같아도 스키마를 모르면 같은 의미로 해석되지 않습니다.
- **C.** Tool B refuses to open the file / Tool B가 파일 열기를 거부한다
  - [오답 · 함정: 열기 실패] 모르는 스키마가 있다고 파일이 열리지 않는 것은 아닙니다.
- **D.** Only Tool A interprets it as intended / Tool A만 의도대로 해석한다 ✅
  - [정답] 같은 스키마를 이해해야 같은 뜻으로 해석됩니다. 스키마가 없는 Tool B는 그 의미를 알지 못합니다.

<details><summary>종합 해설</summary>

정답: D. 스키마를 아는 툴만 의미를 해석합니다.  
  
왜 그런가요?  
스키마는 USD 데이터에 의미를 부여하는 설계도이며, 모든 소비자(툴)가 같은 스키마를 이해해야 데이터가 같은 뜻으로 해석됩니다.  
  
기억 팁: 사전이 있는 쪽만 뜻을 안다.  
  
다시 볼 곳: 레슨 「스키마: 타입 스키마(IsA)와 API 스키마」 1단계 '스키마는 합의된 의미를 주는 설계도'

</details>

### Q-D1-210 · 1.5 · Intermediate · 적용 · doc-verified

A layout artist reads a Cylinder's height, but nobody has authored it. Before filing a 'missing data' ticket, what should they know?

> 레이아웃 아티스트가 Cylinder의 height를 읽었지만 아무도 작성하지 않았습니다. '데이터 누락' 티켓을 올리기 전에 알아야 할 것은 무엇입니까?

- **A.** The schema supplies a fallback value / 스키마가 폴백 값을 준다 ✅
  - [정답] 타입 스키마는 값이 없을 때 쓸 폴백 값을 정의하므로, 작성하지 않아도 의미 있는 값이 돌아옵니다.
- **B.** Unauthored attributes always return 0 / 작성 안 된 어트리뷰트는 항상 0이다
  - [오답 · 함정: 0 반환] 폴백 값은 스키마마다 다르며 0으로 고정되지 않습니다.
- **C.** The cylinder is broken until height is set / height를 정하기 전엔 실린더가 고장이다
  - [오답 · 함정: 고장] 폴백 값이 있으므로 고장이 아닙니다. 읽으면 스키마가 정한 값이 나옵니다.
- **D.** Height comes from the session layer / height는 세션 레이어에서 온다
  - [오답 · 함정: 세션 레이어] 작성되지 않은 값은 레이어가 아니라 스키마 폴백에서 옵니다.

<details><summary>종합 해설</summary>

정답: A. 작성 값이 없으면 스키마 폴백 값이 쓰입니다.  
  
왜 그런가요?  
타입 스키마는 어떤 프로퍼티가 있고, 값이 없을 때 쓸 폴백(fallback) 값이 무엇인지 정의합니다. Cube의 size 폴백이 2인 것과 같은 원리입니다.  
  
기억 팁: 안 적으면 설계도 값.  
  
다시 볼 곳: 레슨 「스키마: 타입 스키마(IsA)와 API 스키마」 3단계 '폴백(fallback) 값'

</details>

### Q-D1-211 · 1.5 · Intermediate · 분석 · doc-verified

A tool exporter writes rigid-body data by changing each mesh's type to RigidBody. What is wrong with this design?

> 어떤 툴 익스포터가 각 메시의 타입을 RigidBody로 바꿔 리지드 바디 데이터를 적습니다. 이 설계의 문제는 무엇입니까?

- **A.** Nothing; RigidBody is the right typed schema / 문제없다. RigidBody가 맞는 타입이다
  - [오답 · 함정: 물리 = 타입] 리지드 바디는 PhysicsRigidBodyAPI라는 API 스키마입니다.
- **B.** It drops Mesh; physics belongs in an API / Mesh를 잃는다. 물리는 API로 더해야 한다 ✅
  - [정답] 타입은 하나뿐이라 타입을 바꾸면 Mesh가 사라집니다. 리지드 바디는 API 스키마로 추가해야 메시로 남습니다.
- **C.** Meshes cannot carry physics at all / 메시는 물리를 전혀 가질 수 없다
  - [오답 · 함정: 물리 불가] 메시도 API로 리지드 바디이자 충돌체가 될 수 있습니다.
- **D.** It is fine if saved as .usda / .usda로 저장하면 괜찮다
  - [오답 · 함정: 포맷 조건] 포맷은 타입 설계 문제를 바꾸지 않습니다. 텍스트로 저장해도 Mesh는 사라집니다.

<details><summary>종합 해설</summary>

정답: B. 물리는 타입이 아니라 API로 더합니다.  
  
왜 그런가요?  
API 스키마는 프림의 타입을 바꾸지 않고 기능을 추가하므로, 메시이면서 동시에 리지드 바디이자 충돌체가 될 수 있습니다. 타입을 바꾸면 하나뿐인 타입이 대체됩니다.  
  
기억 팁: 자격증 대신 직업을 바꾼 실수.  
  
다시 볼 곳: 레슨 「스키마: 타입 스키마(IsA)와 API 스키마」 2단계 '타입 스키마(Typed / IsA): 프림이 무엇인지', 4단계 'API 스키마: 타입을 바꾸지 않고 기능 추가'

</details>

### Q-D1-212 · 1.5 · Intermediate · 적용 · doc-verified

You need to check in a script which API schemas a prim already has. Which call returns that list?

> 스크립트에서 프림에 이미 적용된 API 스키마가 무엇인지 확인해야 합니다. 그 목록을 돌려주는 호출은 무엇입니까?

- **A.** prim.GetAuthoredProperties()
  - [오답 · 함정: 작성 프로퍼티] 작성된 프로퍼티 객체들을 돌려줍니다. API 스키마 이름 목록이 아닙니다.
- **B.** prim.GetPropertyNames()
  - [오답 · 함정: 프로퍼티 조회] 프로퍼티 이름 목록을 돌려줍니다. 적용된 API 스키마 목록이 아닙니다.
- **C.** prim.GetAppliedSchemas() ✅
  - [정답] prim.GetAppliedSchemas()는 적용된 API 스키마 목록을 돌려줍니다.
- **D.** prim.GetPrimTypeInfo()
  - [오답 · 함정: 타입 정보] 타입 정보 객체를 돌려줍니다. 적용 목록 확인은 GetAppliedSchemas()가 직접 합니다.

<details><summary>종합 해설</summary>

정답: C. API 목록은 GetAppliedSchemas()입니다.  
  
왜 그런가요?  
Python에서 prim.GetTypeName()은 타입 이름을, prim.GetAppliedSchemas()는 적용된 API 스키마 목록을 돌려줍니다.  
  
기억 팁: Applied = 딴 자격증 목록.  
  
다시 볼 곳: 레슨 「스키마: 타입 스키마(IsA)와 API 스키마」 6단계 '코드로 확인하기'

</details>

### Q-D1-213 · 1.5 · Beginner · 이해 · doc-verified

Which pairing correctly matches each schema kind to what it does?

> 스키마 종류와 하는 일을 올바르게 짝지은 것은 무엇입니까?

- **A.** Typed: what it is; API: adds features / 타입: 무엇인지, API: 기능 추가 ✅
  - [정답] 타입 스키마는 프림이 무엇인지를 정하고, API 스키마는 타입을 바꾸지 않고 기능을 덧붙입니다.
- **B.** Typed: adds features; API: what it is / 타입: 기능 추가, API: 무엇인지
  - [오답 · 함정: 정반대] 역할이 뒤바뀌었습니다. 프림이 무엇인지는 타입 스키마가 정합니다.
- **C.** Both decide what the prim is / 둘 다 프림이 무엇인지 정한다
  - [오답 · 함정: 둘 다 타입] API는 타입을 정하지 않습니다. 기능만 더합니다.
- **D.** Both only store file format info / 둘 다 파일 포맷 정보만 담는다
  - [오답 · 함정: 포맷 정보] 스키마는 의미를 정하며 파일 포맷과 관계없습니다. 포맷은 저장 방식일 뿐입니다.

<details><summary>종합 해설</summary>

정답: A. 타입 = 정체, API = 기능 추가입니다.  
  
왜 그런가요?  
타입 스키마는 프림이 '무엇인지'를 정의하고, API 스키마는 프림의 타입을 바꾸지 않고 기능(프로퍼티 묶음)을 추가합니다.  
  
기억 팁: 직업 = 정체, 자격증 = 능력.  
  
다시 볼 곳: 레슨 「스키마: 타입 스키마(IsA)와 API 스키마」 2단계 '타입 스키마(Typed / IsA): 프림이 무엇인지', 4단계 'API 스키마: 타입을 바꾸지 않고 기능 추가'

</details>

### Q-D1-214 · 1.5 · Intermediate · 분석 · doc-verified

A script applies CollectionAPI to a prim without any instance name and fails. A teammate says 'the API must be broken'. What is the real cause?

> 스크립트가 인스턴스 이름 없이 CollectionAPI를 프림에 적용하다가 실패합니다. 동료는 'API가 고장났다'고 합니다. 실제 원인은 무엇입니까?

- **A.** A prim may hold only one API / 프림은 API를 하나만 가질 수 있다
  - [오답 · 함정: API 하나] API 스키마는 여러 개를 함께 적용할 수 있습니다.
- **B.** CollectionAPI is a typed schema / CollectionAPI는 타입 스키마다
  - [오답 · 함정: 타입 스키마] CollectionAPI는 API 스키마입니다. 타입이 아닙니다.
- **C.** APIs only apply in .usda layers / API는 .usda 레이어에만 적용된다
  - [오답 · 함정: 포맷 조건] 포맷은 API 적용 가능 여부와 관계없습니다. 원인은 이름 누락입니다.
- **D.** Multiple-apply; it needs a name / 다중 적용이라 이름이 필요하다 ✅
  - [정답] CollectionAPI는 다중 적용 API라 인스턴스 이름을 붙여 적용해야 합니다.

<details><summary>종합 해설</summary>

정답: D. 다중 적용 API는 이름을 붙여야 합니다.  
  
왜 그런가요?  
다중 적용(multiple-apply) API는 인스턴스 이름을 붙여 여러 번 적용합니다(CollectionAPI:visible 등). 이름 없이 단일 적용처럼 쓰려는 것은 흔한 실수입니다.  
  
기억 팁: 다중 적용 = 이름표 필수.  
  
다시 볼 곳: 레슨 「스키마: 타입 스키마(IsA)와 API 스키마」 5단계 '단일 적용과 다중 적용'

</details>

### Q-D1-215 · 1.5 · Advanced · 분석 · 심화 · code-verified

What does this code print?

> 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, UsdGeom
stage = Usd.Stage.CreateInMemory()
UsdGeom.Cube.Define(stage, "/Fixture")
UsdGeom.Xform.Define(stage, "/Fixture")
print(stage.GetPrimAtPath("/Fixture").GetTypeName())
```

- **A.** CubeXform
  - [오답 · 함정: 타입 합성] 타입 이름은 합쳐지지 않습니다. 프림의 타입은 하나입니다.
- **B.** Cube
  - [오답 · 함정: 첫 정의 우선] 첫 Define이 계속 이기는 것이 아닙니다. 나중 Define이 타입을 다시 적습니다.
- **C.** Xform ✅
  - [정답] 같은 경로에 Xform.Define을 다시 호출하면 그 프림의 하나뿐인 타입이 Xform으로 정해집니다.
- **D.** ['Cube', 'Xform']
  - [오답 · 함정: 타입 목록] GetTypeName()은 목록이 아니라 타입 이름 하나를 돌려줍니다.

<details><summary>종합 해설</summary>

정답: C. 프림의 타입은 하나이며 마지막 Define이 정합니다.  
  
왜 그런가요?  
스키마 클래스의 Define()은 그 경로에 그 타입의 프림을 정의합니다. 프림은 하나의 타입만 가지므로 두 번째 Define 뒤의 타입은 Xform입니다.  
  
기억 팁: 직업란은 한 칸.  
  
다시 볼 곳: 레슨 「스키마: 타입 스키마(IsA)와 API 스키마」 2단계 '타입 스키마(Typed / IsA): 프림이 무엇인지'

</details>

### Q-D1-216 · 1.5 · Advanced · 분석 · doc-verified

A vendor proposes a new typed schema 'RobotLink' that duplicates Mesh and adds mass and collision fields, 'so links are one type'. Based on the schema rules, which alternative is better?

> 공급사가 Mesh를 복제하고 질량·충돌 필드를 더한 새 타입 스키마 'RobotLink'를 제안합니다. '링크를 한 타입으로 만들기 위해서'라고 합니다. 스키마 규칙상 더 나은 대안은 무엇입니까?

- **A.** Convert links to .usdc so tools infer physics / 링크를 .usdc로 바꿔 툴이 물리를 추론하게
  - [오답 · 함정: 포맷 = 의미] 인코딩을 바꾼다고 없던 의미가 생기지 않습니다.
- **B.** Give each link two types: Mesh and RobotLink / 링크마다 Mesh와 RobotLink 두 타입
  - [오답 · 함정: 다중 타입] 프림은 하나의 타입만 가집니다. 두 타입을 줄 수 없습니다.
- **C.** Store physics in the file name instead / 물리 정보를 파일 이름에 담는다
  - [오답 · 함정: 이름에 의미] 파일 이름은 툴이 합의한 의미가 아닙니다. 스키마가 의미를 줍니다.
- **D.** Keep Mesh; apply the physics APIs / Mesh를 유지하고 물리 API를 적용한다 ✅
  - [정답] API 스키마는 타입을 바꾸지 않고 기능을 더하므로, 기존 Mesh를 그대로 두고 리지드 바디·충돌 API를 적용하면 됩니다.

<details><summary>종합 해설</summary>

정답: D. 타입은 그대로 두고 기능은 API로 더합니다.  
  
왜 그런가요?  
API 스키마는 프림의 타입을 바꾸지 않고 기능을 추가합니다. 메시이면서 리지드 바디이자 충돌체가 될 수 있으므로, Mesh를 복제한 새 타입을 만들 필요가 없습니다.  
  
기억 팁: 직업은 그대로, 자격증만 추가.  
  
다시 볼 곳: 레슨 「스키마: 타입 스키마(IsA)와 API 스키마」 1단계 '스키마는 합의된 의미를 주는 설계도', 4단계 'API 스키마: 타입을 바꾸지 않고 기능 추가'

</details>

### Q-D1-217 · 1.6 · Beginner · 기억 · doc-verified

Which kind of attribute value does not depend on time?

> 시간과 관계없는 어트리뷰트 값은 어느 것입니까?

- **A.** The value at frame 0 / 0프레임의 값
  - [오답 · 함정: 기본값 = 0프레임] '기본값 = 0프레임 값'이 아닙니다. 0프레임 값은 시간에 묶인 값입니다.
- **B.** A time sample / 타임 샘플
  - [오답 · 함정: 샘플 = 상수] 타임 샘플은 특정 타임코드에 묶인 값입니다. 시간과 관계가 있습니다.
- **C.** The default value / 기본값 ✅
  - [정답] 기본값은 시간과 무관한 값이고, 타임 샘플은 특정 타임코드에서의 값입니다.
- **D.** The interpolated value / 보간된 값
  - [오답 · 함정: 보간 = 상수] 보간 값은 샘플 사이 시간마다 달라집니다. 시간과 관계가 있는 값입니다.

<details><summary>종합 해설</summary>

정답: C. 시간과 무관한 값은 기본값입니다.  
  
왜 그런가요?  
기본값(default)은 시간과 무관한 값이며 double size = 0.4처럼 작성합니다. 타임 샘플은 특정 타임코드에서의 값입니다.  
  
기억 팁: 평소 습관 = 기본값.  
  
다시 볼 곳: 레슨 「기본값, 타임코드, 타임 샘플」 1단계 '두 가지 작성 방식'

</details>

### Q-D1-218 · 1.6 · Beginner · 기억 · doc-verified

If a layer does not author timeCodesPerSecond, what value is used?

> 레이어에 timeCodesPerSecond가 작성되어 있지 않으면 어떤 값이 쓰입니까?

- **A.** 24 ✅
  - [정답] 타임코드는 timeCodesPerSecond로 초와 연결되며 작성하지 않으면 기본 24입니다.
- **B.** 30
  - [오답 · 함정: 방송 프레임] 30은 흔한 영상 프레임 수지만 USD의 기본값은 24입니다.
- **C.** 60
  - [오답 · 함정: 게임 프레임] 60은 기본값이 아닙니다. 작성하지 않으면 24입니다.
- **D.** 1
  - [오답 · 함정: 1초 1코드] 단위 없는 숫자라는 점과 혼동한 것입니다. 기본값은 24입니다.

<details><summary>종합 해설</summary>

정답: A. timeCodesPerSecond 기본값은 24입니다.  
  
왜 그런가요?  
타임코드는 단위가 없는 숫자이며, timeCodesPerSecond(기본 24)로 초와 연결됩니다.  
  
기억 팁: 영화 24프레임.  
  
다시 볼 곳: 레슨 「기본값, 타임코드, 타임 샘플」 5단계 '타임코드와 초'

</details>

### Q-D1-219 · 1.6 · Beginner · 이해 · doc-verified

A conveyor speed is authored as speed = 5.0 with no samples, and the stage plays 0 to 240. A QA script reads it at time 1000, outside the range. What happens?

> 컨베이어 속도가 샘플 없이 speed = 5.0으로 작성되어 있고 스테이지 재생 범위는 0~240입니다. QA 스크립트가 범위 밖 시간 1000에서 읽습니다. 어떻게 됩니까?

- **A.** 0.0
  - [오답 · 함정: 숫자 기본] 작성된 기본값 5.0이 나옵니다. 0으로 바뀌지 않습니다.
- **B.** None
  - [오답 · 함정: 범위 밖 = 없음] 기본값이 있으므로 어떤 시간에도 값이 있습니다.
- **C.** 5.0 ✅
  - [정답] 타임 샘플이 없으면 어느 시간으로 질의하든 기본값이 나옵니다. 재생 범위 밖이어도 오류가 아닙니다.
- **D.** An out-of-range error / 범위 밖 오류
  - [오답 · 함정: 범위 오류] 재생 범위 밖 시간으로 질의해도 오류가 나지 않습니다.

<details><summary>종합 해설</summary>

정답: C. 샘플이 없으면 모든 시간에 기본값이 나옵니다.  
  
왜 그런가요?  
어트리뷰트에 기본값만 있고 타임 샘플이 없으면 어느 시간으로 질의하든 그 기본값이 나옵니다. 재생 범위(start/endTimeCode) 밖의 시간이라도 오류가 나지 않습니다.  
  
기억 팁: 메모가 없으면 평소 습관.  
  
다시 볼 곳: 레슨 「기본값, 타임코드, 타임 샘플」 3단계 '타임 샘플이 없으면 기본값이 모든 시간의 값'

</details>

### Q-D1-220 · 1.6 · Beginner · 이해 · doc-verified

A bool attribute has samples {0: false, 10: true}. What is its value at time 5?

> bool 어트리뷰트에 샘플 {0: false, 10: true}가 있습니다. 시간 5에서의 값은 무엇입니까?

- **A.** true
  - [오답 · 함정: 다음 값] 다음 샘플 값으로 미리 바뀌지 않습니다. 시간 10이 되어야 true가 됩니다.
- **B.** false ✅
  - [정답] bool은 보간할 수 없는 타입이라 다음 샘플 전까지 이전 값(false)을 유지합니다.
- **C.** An error / 오류 발생
  - [오답 · 함정: 샘플 사이 오류] 샘플 사이를 읽어도 오류가 나지 않습니다. 이전 값이 유지됩니다.
- **D.** None
  - [오답 · 함정: 값 없음] 샘플 사이에도 값이 있습니다. 이전 샘플 값이 유지됩니다. bool에는 중간값이 없습니다.

<details><summary>종합 해설</summary>

정답: B. bool은 이전 값을 유지(held)합니다.  
  
왜 그런가요?  
double/float 계열은 기본적으로 선형 보간되고, string·token·bool·int처럼 보간할 수 없는 타입은 이전 값을 유지(held)합니다.  
  
기억 팁: 켜고 끄기에는 중간이 없다.  
  
다시 볼 곳: 레슨 「기본값, 타임코드, 타임 샘플」 4단계 '샘플 사이의 값: 보간'

</details>

### Q-D1-221 · 1.6 · Beginner · 이해 · doc-verified

A double attribute has samples {10: 2.0, 20: 4.0}. What is its value at time 15?

> double 어트리뷰트에 샘플 {10: 2.0, 20: 4.0}이 있습니다. 시간 15에서의 값은 무엇입니까?

- **A.** 4.0
  - [오답 · 함정: 다음 값] 다음 샘플 값으로 미리 바뀌지 않습니다. 중간값이 계산됩니다.
- **B.** 2.0
  - [오답 · 함정: 이전 값 유지] 이전 값 유지는 bool·string 같은 타입의 규칙입니다. double은 선형 보간입니다.
- **C.** 3.0 ✅
  - [정답] double은 기본적으로 선형 보간되므로 10과 20의 중간인 15에서는 2.0과 4.0의 중간값 3.0입니다.
- **D.** None
  - [오답 · 함정: 샘플 없음] 15에 샘플이 없어도 양옆 샘플로 보간한 값이 나옵니다.

<details><summary>종합 해설</summary>

정답: C. 실수는 샘플 사이에서 선형 보간됩니다.  
  
왜 그런가요?  
샘플 사이의 값은 보간됩니다. double/float 계열은 기본적으로 선형 보간(linear)되어 중간 시간에는 중간값이 나옵니다.  
  
기억 팁: 실수는 비탈길, bool은 계단.  
  
다시 볼 곳: 레슨 「기본값, 타임코드, 타임 샘플」 4단계 '샘플 사이의 값: 보간'

</details>

### Q-D1-222 · 1.6 · Beginner · 이해 · doc-verified

A float attribute has samples {5: 1.0, 15: 3.0}. What does reading it at time 0 return?

> float 어트리뷰트에 샘플 {5: 1.0, 15: 3.0}이 있습니다. 시간 0에서 읽으면 무엇이 나옵니까?

- **A.** 3.0
  - [오답 · 함정: 마지막 값] 마지막 샘플 값은 마지막 이후에 유지됩니다. 시간 0은 첫 샘플 이전입니다.
- **B.** 0.0
  - [오답 · 함정: 앞쪽 연장] 샘플 밖으로 직선을 연장하지 않습니다. 경계 값이 유지됩니다.
- **C.** None
  - [오답 · 함정: 범위 밖 = 없음] 첫 샘플 이전에도 값이 있습니다. 첫 샘플 값이 유지됩니다.
- **D.** 1.0 ✅
  - [정답] 첫 샘플 이전에는 경계 값이 유지되므로 첫 샘플 값 1.0이 나옵니다. 앞쪽으로 연장 계산하지 않습니다.

<details><summary>종합 해설</summary>

정답: D. 첫 샘플 이전은 첫 샘플 값입니다.  
  
왜 그런가요?  
첫 샘플 이전과 마지막 샘플 이후에는 경계 값이 유지됩니다. 그래서 시간 0은 첫 샘플(5) 값 1.0입니다.  
  
기억 팁: 앞뒤 바깥은 끝값 고정.  
  
다시 볼 곳: 레슨 「기본값, 타임코드, 타임 샘플」 4단계 '샘플 사이의 값: 보간'

</details>

### Q-D1-223 · 1.6 · Intermediate · 분석 · doc-verified

An attribute has time samples {0: 1.0, 24: 2.0} and no default. A script calls attr.Get() with no time argument. What does it return?

> 어트리뷰트에 타임 샘플 {0: 1.0, 24: 2.0}이 있고 기본값은 없습니다. 스크립트가 시간 인자 없이 attr.Get()을 호출합니다. 무엇이 나옵니까?

- **A.** 1.0
  - [오답 · 함정: 기본값 = 0프레임] '기본값 = 0프레임 값'이 아닙니다. Default 시간은 0프레임과 다릅니다.
- **B.** None ✅
  - [정답] 시간 없이 Get()하면 Default 시간으로 질의합니다. 기본값이 없으므로 값이 없습니다(None).
- **C.** An error / 오류 발생
  - [오답 · 함정: 질의 오류] 기본값이 없어도 오류가 나지 않습니다. 값이 없다는 뜻의 None이 돌아옵니다.
- **D.** 2.0
  - [오답 · 함정: 마지막 샘플] Default 시간은 마지막 샘플을 가리키지 않습니다.

<details><summary>종합 해설</summary>

정답: B. 샘플만 있으면 Default 질의는 None입니다.  
  
왜 그런가요?  
기본값은 Usd.TimeCode.Default()로 질의하는 별도의 값입니다. 타임 샘플만 있고 기본값이 없는 어트리뷰트를 Default 시간으로 질의하면 값이 없습니다(None).  
  
기억 팁: 평소 습관이 없으면 대답할 게 없다.  
  
다시 볼 곳: 레슨 「기본값, 타임코드, 타임 샘플」 2단계 '기본값 ≠ 0프레임 값'

</details>

### Q-D1-224 · 1.6 · Intermediate · 적용 · doc-verified

A gripper's open/closed state is stored as a token with samples {0: "open", 30: "closed"}. An animator expects a halfway state at time 15. What will they see?

> 그리퍼의 열림/닫힘 상태가 token 샘플 {0: "open", 30: "closed"}로 저장되어 있습니다. 애니메이터는 시간 15에서 중간 상태를 기대합니다. 무엇이 보입니까?

- **A.** "open" until time 30 / 시간 30 전까지 "open" ✅
  - [정답] token은 보간할 수 없는 타입이라 다음 샘플 전까지 이전 값을 유지합니다.
- **B.** A blend of open and closed / open과 closed의 혼합
  - [오답 · 함정: 문자 보간] 문자열·token은 섞을 수 없습니다. 이전 값을 유지합니다.
- **C.** "closed" from time 15 / 시간 15부터 "closed"
  - [오답 · 함정: 중간에 전환] 중간 시점에서 바뀌지 않습니다. 샘플 시간 30에 바뀝니다.
- **D.** No value between samples / 샘플 사이에는 값이 없다
  - [오답 · 함정: 값 없음] 샘플 사이에도 이전 샘플 값이 유지됩니다. 값이 비는 구간은 없습니다.

<details><summary>종합 해설</summary>

정답: A. token은 held라 중간 상태가 없습니다.  
  
왜 그런가요?  
string·token·bool·int처럼 보간할 수 없는 타입은 이전 값을 유지(held)합니다. 부드러운 중간 상태가 필요하면 실수 어트리뷰트로 표현해야 합니다.  
  
기억 팁: 글자는 반쯤 바뀌지 않는다.  
  
다시 볼 곳: 레슨 「기본값, 타임코드, 타임 샘플」 4단계 '샘플 사이의 값: 보간'

</details>

### Q-D1-225 · 1.6 · Intermediate · 분석 · doc-verified

A weak animation layer has time samples for /Arm.angle. A stronger layer authors only a default value of 0 for the same attribute. What does the stage show over time?

> 약한 애니메이션 레이어에 /Arm.angle의 타임 샘플이 있습니다. 더 강한 레이어는 같은 어트리뷰트에 기본값 0만 작성했습니다. 스테이지에는 시간에 따라 무엇이 보입니까?

- **A.** An error from conflicting opinions / 오피니언 충돌로 오류
  - [오답 · 함정: 충돌 오류] 충돌은 강도 규칙으로 풀립니다. 오류가 나지 않습니다.
- **B.** The weak samples, since samples beat defaults / 약한 샘플. 샘플이 기본값을 이긴다
  - [오답 · 함정: 샘플 우선] 약한 레이어의 타임 샘플이 강한 레이어의 기본값을 이긴다는 것은 흔한 오해입니다.
- **C.** A mix: 0 at frame 0, samples after / 섞임: 0프레임은 0, 이후는 샘플
  - [오답 · 함정: 섞임] 강도에 따라 한쪽만 씁니다. 시간별로 섞지 않으므로 0프레임도 샘플이 아닌 0입니다.
- **D.** 0 at every time; the samples are hidden / 모든 시간에 0. 샘플은 가려진다 ✅
  - [정답] 더 강한 레이어에 기본값만 있으면 약한 레이어의 타임 샘플은 가려집니다.

<details><summary>종합 해설</summary>

정답: D. 강한 기본값이 약한 샘플을 가립니다.  
  
왜 그런가요?  
더 강한 레이어에 기본값만 있으면 약한 레이어의 타임 샘플은 가려집니다. 애니메이션을 살리려면 강한 쪽의 기본값을 지워야 합니다.  
  
기억 팁: 강한 쪽의 평소 습관이 약한 쪽 달력을 덮는다.  
  
다시 볼 곳: 레슨 「기본값, 타임코드, 타임 샘플」 6단계 '강도와의 관계, 그리고 시뮬레이션과의 차이'

</details>

### Q-D1-226 · 1.6 · Intermediate · 분석 · doc-verified

A strong layer has samples {0: 1, 10: 2} for an attribute and a weak layer has samples {5: 9, 20: 9}. Which samples does the stage use?

> 강한 레이어에 어떤 어트리뷰트의 샘플 {0: 1, 10: 2}가 있고 약한 레이어에 샘플 {5: 9, 20: 9}가 있습니다. 스테이지는 어떤 샘플을 씁니까?

- **A.** Only the strong layer's samples / 강한 레이어의 샘플만 ✅
  - [정답] 강한 쪽에 타임 샘플이 있으면 그 샘플만 쓰고 약한 쪽 샘플과 섞지 않습니다.
- **B.** All four samples merged by time / 네 샘플을 시간순으로 합친다
  - [오답 · 함정: 샘플 병합] 레이어 간 샘플은 섞이지 않습니다. 강한 쪽만 씁니다.
- **C.** The weak samples after time 10 / 시간 10 이후는 약한 샘플
  - [오답 · 함정: 빈 구간 채움] 강한 쪽 샘플이 끝나도 약한 쪽으로 넘어가지 않습니다. 경계 값이 유지됩니다.
- **D.** The average of both layers / 두 레이어의 평균
  - [오답 · 함정: 평균] 오피니언은 평균 내지 않습니다. 강한 쪽 샘플만 그대로 씁니다.

<details><summary>종합 해설</summary>

정답: A. 강한 쪽 샘플만 쓰고 섞지 않습니다.  
  
왜 그런가요?  
강한 쪽에 타임 샘플이 있으면 그 샘플만 쓰고 약한 쪽 샘플과 섞지 않습니다. 시간 10 이후에는 강한 쪽 마지막 값이 유지됩니다.  
  
기억 팁: 달력은 한 장만 본다.  
  
다시 볼 곳: 레슨 「기본값, 타임코드, 타임 샘플」 4단계 '샘플 사이의 값: 보간', 6단계 '강도와의 관계, 그리고 시뮬레이션과의 차이'

</details>

### Q-D1-227 · 1.6 · Intermediate · 적용 · doc-verified

A layer sets timeCodesPerSecond = 48. A sample sits at time code 96. How many seconds into playback is that?

> 레이어가 timeCodesPerSecond = 48로 정했습니다. 샘플이 타임코드 96에 있습니다. 재생 몇 초 지점입니까?

- **A.** 4 seconds / 4초
  - [오답 · 함정: 기본 24 사용] 기본값 24로 나눈 결과입니다. 이 레이어는 48로 정했습니다.
- **B.** 2 seconds / 2초 ✅
  - [정답] 타임코드는 단위 없는 숫자이고 timeCodesPerSecond로 초와 연결되므로 96 ÷ 48 = 2초입니다.
- **C.** 96 seconds / 96초
  - [오답 · 함정: 타임코드 = 초] 타임코드는 초가 아닙니다. timeCodesPerSecond로 환산합니다.
- **D.** 0.5 seconds / 0.5초
  - [오답 · 함정: 거꾸로 나눔] 48 ÷ 96으로 거꾸로 나눈 값입니다. 타임코드를 초당 코드 수로 나눠야 합니다.

<details><summary>종합 해설</summary>

정답: B. 초 = 타임코드 ÷ timeCodesPerSecond입니다.  
  
왜 그런가요?  
타임코드는 단위가 없는 숫자이며, timeCodesPerSecond(기본 24)로 초와 연결됩니다. 이 레이어는 48이므로 96은 2초입니다.  
  
기억 팁: 코드 ÷ 초당 코드 = 초.  
  
다시 볼 곳: 레슨 「기본값, 타임코드, 타임 샘플」 5단계 '타임코드와 초'

</details>

### Q-D1-228 · 1.6 · Advanced · 분석 · 심화 · code-verified

A lift's height is recorded at two frames and no default is authored. What does this code print?

> 리프트 높이가 두 프레임에 기록되었고 기본값은 작성하지 않았습니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
lift_stage = Usd.Stage.CreateInMemory()
lift = lift_stage.DefinePrim("/Factory/Lift", "Xform")
height = lift.CreateAttribute("lift:height", Sdf.ValueTypeNames.Double)
for frame, value in [(10, 4.0), (30, 7.0)]:
    height.Set(value, frame)
print(height.GetTimeSamples(), height.Get())
```

- **A.** [] 7.0
  - [오답 · 함정: Set = 기본값] 시간을 준 Set은 타임 샘플을 만듭니다. 기본값을 덮어쓰지 않습니다.
- **B.** [10.0, 30.0] 4.0
  - [오답 · 함정: 첫 샘플 = 기본값] 첫 샘플이 기본값이 되지 않습니다. 기본값은 따로 작성해야 합니다.
- **C.** [0.0, 10.0, 30.0] None
  - [오답 · 함정: 0프레임 자동 생성] 0프레임 샘플은 자동으로 생기지 않습니다. 작성한 두 시간만 있습니다.
- **D.** [10.0, 30.0] None ✅
  - [정답] 타임 샘플 두 개가 기록되었고 기본값은 작성되지 않았습니다. 그래서 시간 없는 Get()은 None입니다.

<details><summary>종합 해설</summary>

정답: D. 샘플만 작성하면 기본값은 비어 있습니다.  
  
왜 그런가요?  
기본값은 Usd.TimeCode.Default()로 질의하는 별도의 값입니다. 타임 샘플만 있고 기본값이 없는 어트리뷰트를 Default 시간으로 질의하면 값이 없습니다(None).  
  
기억 팁: 달력과 평소 습관은 다른 칸.  
  
다시 볼 곳: 레슨 「기본값, 타임코드, 타임 샘플」 1단계 '두 가지 작성 방식', 2단계 '기본값 ≠ 0프레임 값'

</details>

### Q-D1-229 · 1.6 · Advanced · 분석 · 심화 · code-verified

A dock gate's opening is sampled at two frames, then the stage interpolation mode is changed. What does this code print?

> 도크 게이트의 열림 값이 두 프레임에 샘플링된 뒤 스테이지 보간 방식이 바뀝니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
gate_stage = Usd.Stage.CreateInMemory()
gate = gate_stage.DefinePrim("/Dock/Gate", "Xform")
opening = gate.CreateAttribute("gate:opening", Sdf.ValueTypeNames.Double)
for frame, value in [(10, 2.0), (20, 4.0)]:
    opening.Set(value, frame)
linear_mid = opening.Get(15)
gate_stage.SetInterpolationType(Usd.InterpolationTypeHeld)
print(linear_mid, opening.Get(15))
```

- **A.** 2.0 2.0
  - [오답 · 함정: 처음부터 held] 기본 보간은 선형이라 처음 값은 중간값 3.0입니다.
- **B.** 3.0 3.0
  - [오답 · 함정: 설정 무시] 스테이지 보간 방식을 Held로 바꾸면 실수 타입도 계단식으로 바뀝니다.
- **C.** 3.0 2.0 ✅
  - [정답] 처음에는 double이 선형 보간되어 3.0이고, 스테이지 보간을 Held로 바꾸면 이전 샘플 값 2.0이 유지됩니다.
- **D.** 3.0 4.0
  - [오답 · 함정: 다음 값 유지] Held는 다음 값이 아니라 이전 값을 유지합니다.

<details><summary>종합 해설</summary>

정답: C. 기본은 선형, Held 설정 뒤에는 이전 값 유지입니다.  
  
왜 그런가요?  
double/float 계열은 기본적으로 선형 보간됩니다. 스테이지 보간 방식을 Held로 바꾸면 실수 타입도 계단식으로 유지됩니다.  
  
기억 팁: 비탈길을 계단으로 바꾸는 스위치.  
  
다시 볼 곳: 레슨 「기본값, 타임코드, 타임 샘플」 4단계 '샘플 사이의 값: 보간'

</details>

### Q-D1-230 · 1.6 · Advanced · 분석 · doc-verified

A robot arm's joint angle is recorded as time samples from a real run. A tester claims that replaying the stage will 're-run the physics' and may produce different angles. What is correct?

> 로봇 팔의 조인트 각도가 실제 실행에서 타임 샘플로 기록되었습니다. 테스터는 스테이지를 다시 재생하면 '물리를 다시 돌려' 각도가 달라질 수 있다고 주장합니다. 맞는 것은 무엇입니까?

- **A.** Replay reads the same recorded values / 재생은 같은 기록 값을 읽는다 ✅
  - [정답] 타임 샘플은 기록된 값일 뿐 물리 시뮬레이션 명령이 아닙니다. 재생하면 같은 값이 다시 읽힙니다.
- **B.** Each replay re-simulates the joint / 재생할 때마다 조인트를 다시 시뮬레이션한다
  - [오답 · 함정: 샘플 = 명령] 타임 샘플은 명령이 아니라 기록입니다. USD는 다시 시뮬레이션하지 않습니다.
- **C.** Samples change if the layer is .usdc / .usdc 레이어면 샘플이 바뀐다
  - [오답 · 함정: 포맷 조건] 포맷은 값을 바꾸지 않습니다. 기록된 샘플은 텍스트든 바이너리든 같습니다.
- **D.** Replay always starts from the default value / 재생은 항상 기본값에서 시작한다
  - [오답 · 함정: 기본값 시작] 기본값과 타임 샘플은 별개의 값입니다. 샘플이 있으면 샘플이 쓰입니다.

<details><summary>종합 해설</summary>

정답: A. 타임 샘플은 기록이지 시뮬레이션 명령이 아닙니다.  
  
왜 그런가요?  
타임 샘플은 '기록된 값'일 뿐, 물리 시뮬레이션 명령이 아닙니다. 같은 스테이지를 재생하면 같은 시간에 같은 값이 나옵니다.  
  
기억 팁: 녹화본은 다시 틀어도 같다.  
  
다시 볼 곳: 레슨 「기본값, 타임코드, 타임 샘플」 6단계 '강도와의 관계, 그리고 시뮬레이션과의 차이'

</details>

### Q-D1-231 · 1.6 · Beginner · 기억 · doc-verified

Which .usda line authors time samples rather than a default value?

> 기본값이 아니라 타임 샘플을 작성하는 .usda 줄은 무엇입니까?

- **A.** double size = 0.4
  - [오답 · 함정: 기본값 표기] 시간 없이 값만 적은 것은 기본값입니다. 타임 샘플이 아닙니다.
- **B.** double size.timeSamples = { 0: 0.4, 24: 0.8 } ✅
  - [정답] .timeSamples 뒤에 {타임코드: 값} 쌍을 적으면 특정 타임코드에서의 값, 즉 타임 샘플이 됩니다.
- **C.** double size.default = { 0: 0.4, 24: 0.8 }
  - [오답 · 함정: 가짜 문법] .default라는 시간 표기는 없습니다. 타임 샘플은 .timeSamples로 적습니다.
- **D.** custom double size = [0.4, 0.8]
  - [오답 · 함정: 배열 = 샘플] 배열 값은 시간과 무관한 한 값입니다. 시간별 샘플이 아닙니다.

<details><summary>종합 해설</summary>

정답: B. .timeSamples가 타임 샘플 표기입니다.  
  
왜 그런가요?  
기본값은 double size = 0.4처럼, 타임 샘플은 double size.timeSamples = { 0: 0.4, 24: 0.8 }처럼 작성합니다.  
  
기억 팁: timeSamples = 달력 메모.  
  
다시 볼 곳: 레슨 「기본값, 타임코드, 타임 샘플」 1단계 '두 가지 작성 방식'

</details>

### Q-D1-232 · 1.6 · Beginner · 이해 · doc-verified

An attribute has only a default value of 0.5. A script reads it at time 12. What is returned?

> 어트리뷰트에 기본값 0.5만 있습니다. 스크립트가 시간 12에서 읽습니다. 무엇이 나옵니까?

- **A.** 0.5, the default / 기본값 0.5 ✅
  - [정답] 숫자 시간으로 질의했는데 타임 샘플이 없다면 기본값이 반환됩니다. 샘플이 없으면 숫자 시간에도 기본값이 나옵니다.
- **B.** None, since no sample is at 12 / 12에 샘플이 없으니 None
  - [오답 · 함정: 샘플 필수] 샘플이 없으면 기본값이 모든 시간의 값입니다. 정답의 근거: 샘플이 없으면 숫자 시간에도 기본값이 나옵니다.
- **C.** 0.0, the numeric fallback / 숫자 폴백 0.0
  - [오답 · 함정: 0 반환] 작성된 기본값 0.5가 나옵니다. 0이 아닙니다. 정답의 근거: 샘플이 없으면 숫자 시간에도 기본값이 나옵니다.
- **D.** An error for a missing sample / 샘플이 없다는 오류
  - [오답 · 함정: 오류] 샘플이 없어도 오류가 아닙니다. 기본값이 쓰입니다. 정답의 근거: 샘플이 없으면 숫자 시간에도 기본값이 나옵니다.

<details><summary>종합 해설</summary>

정답: A. 샘플이 없으면 숫자 시간에도 기본값이 나옵니다.  
  
왜 그런가요?  
숫자 시간(예: 12)으로 질의했는데 타임 샘플이 없다면 기본값이 반환됩니다. 기본값만 있으면 어느 시간으로 질의하든 그 기본값입니다.  
  
기억 팁: 메모 없는 날은 평소대로.  
  
다시 볼 곳: 레슨 「기본값, 타임코드, 타임 샘플」 2단계 '기본값 ≠ 0프레임 값', 3단계 '타임 샘플이 없으면 기본값이 모든 시간의 값'

</details>

### Q-D1-233 · 1.6 · Beginner · 기억 · doc-verified

What do startTimeCode and endTimeCode describe?

> startTimeCode와 endTimeCode는 무엇을 설명합니까?

- **A.** The first and last time samples / 첫 샘플과 마지막 샘플
  - [오답 · 함정: 샘플 = 범위] 샘플 위치와 별개로 작성하는 재생 범위 정보입니다.
- **B.** The only times values can be read / 값을 읽을 수 있는 유일한 시간
  - [오답 · 함정: 범위 밖 불가] 범위 밖 시간으로 질의해도 오류가 나지 않습니다.
- **C.** Frames per second of the stage / 스테이지의 초당 프레임 수
  - [오답 · 함정: fps] 초와의 연결은 timeCodesPerSecond가 맡습니다.
- **D.** Playback range (layer metadata) / 재생 범위(레이어 메타데이터) ✅
  - [정답] startTimeCode/endTimeCode는 재생 범위를 설명하는 레이어 메타데이터입니다.

<details><summary>종합 해설</summary>

정답: D. 재생 범위를 설명하는 레이어 메타데이터입니다.  
  
왜 그런가요?  
startTimeCode/endTimeCode는 재생 범위를 설명하는 레이어 메타데이터입니다. 이 범위 밖의 시간으로 질의해도 오류가 나지 않습니다.  
  
기억 팁: start/end = 재생 구간 안내.  
  
다시 볼 곳: 레슨 「기본값, 타임코드, 타임 샘플」 3단계 '타임 샘플이 없으면 기본값이 모든 시간의 값', 5단계 '타임코드와 초'

</details>

### Q-D1-234 · 1.6 · Beginner · 이해 · doc-verified

An int attribute 'stage_index' has samples {0: 1, 10: 3}. What is its value at time 5?

> int 어트리뷰트 'stage_index'에 샘플 {0: 1, 10: 3}이 있습니다. 시간 5에서의 값은 무엇입니까?

- **A.** 2
  - [오답 · 함정: 선형 보간] 선형 보간은 실수 계열의 규칙입니다. int는 이전 값을 유지합니다.
- **B.** 1 ✅
  - [정답] int는 보간할 수 없는 타입이라 다음 샘플 전까지 이전 값 1을 유지합니다.
- **C.** 3
  - [오답 · 함정: 다음 값] 다음 샘플 값으로 미리 바뀌지 않습니다. 시간 10이 되어야 3입니다.
- **D.** 0
  - [오답 · 함정: 0으로 초기화] 샘플 사이 값은 0으로 초기화되지 않습니다. 이전 값이 유지됩니다.

<details><summary>종합 해설</summary>

정답: B. int는 이전 값을 유지합니다.  
  
왜 그런가요?  
double/float 계열은 선형 보간되지만 string·token·bool·int처럼 보간할 수 없는 타입은 이전 값을 유지(held)합니다.  
  
기억 팁: 정수는 계단식.  
  
다시 볼 곳: 레슨 「기본값, 타임코드, 타임 샘플」 4단계 '샘플 사이의 값: 보간'

</details>

### Q-D1-235 · 1.6 · Beginner · 이해 · doc-verified

Why is 'the default value is the value at frame 0' a wrong statement?

> '기본값은 0프레임의 값이다'가 틀린 말인 이유는 무엇입니까?

- **A.** Defaults exist only at frame 1 / 기본값은 1프레임에만 있다
  - [오답 · 함정: 1프레임] 기본값은 어떤 프레임에도 묶이지 않습니다. 정답의 근거: 기본값과 0프레임 값은 다른 칸입니다.
- **B.** Frame 0 is always empty in USD / USD에서 0프레임은 항상 비어 있다
  - [오답 · 함정: 0프레임 없음] 0프레임에도 샘플을 작성할 수 있습니다. 문제는 개념 혼동입니다.
- **C.** A separate, time-free value / 기본값은 시간과 무관한 별도 값이다 ✅
  - [정답] 기본값은 Usd.TimeCode.Default()로 질의하는 별도의 값이며, 0프레임 샘플과 다릅니다.
- **D.** Defaults are stored as metadata / 기본값은 메타데이터로 저장된다
  - [오답 · 함정: 메타데이터] 기본값은 어트리뷰트 값입니다. 메타데이터가 아닙니다.

<details><summary>종합 해설</summary>

정답: C. 기본값과 0프레임 값은 다른 칸입니다.  
  
왜 그런가요?  
'기본값 = 0프레임 값'이 아닙니다. 기본값은 Usd.TimeCode.Default()로 질의하는 별도의 값이고, 0프레임 값은 타임 샘플입니다.  
  
기억 팁: 평소 습관 ≠ 1일 메모.  
  
다시 볼 곳: 레슨 「기본값, 타임코드, 타임 샘플」 2단계 '기본값 ≠ 0프레임 값'

</details>

### Q-D1-236 · 1.6 · Intermediate · 적용 · doc-verified

A safety light's intensity should jump between levels with no smooth ramp, even though it is a float. What setting achieves this without changing the type?

> 안전등 밝기가 float이지만 부드러운 변화 없이 단계별로 바로 바뀌어야 합니다. 타입을 바꾸지 않고 이렇게 하는 설정은 무엇입니까?

- **A.** Author only a default value / 기본값만 작성
  - [오답 · 함정: 기본값] 기본값만 있으면 값이 아예 바뀌지 않습니다. 단계 변화가 사라집니다.
- **B.** Store the intensity as metadata / 밝기를 메타데이터로 저장
  - [오답 · 함정: 메타데이터] 메타데이터는 타임 샘플을 가질 수 없습니다. 시간 변화를 담지 못합니다.
- **C.** Use timeCodesPerSecond = 1 / timeCodesPerSecond = 1로 설정
  - [오답 · 함정: 초 변환] 초 변환 비율은 보간 방식을 바꾸지 않습니다. 정답의 근거: Held 보간으로 실수도 계단식이 됩니다.
- **D.** Set stage interpolation to Held / 스테이지 보간 방식을 Held로 ✅
  - [정답] 스테이지 보간 방식을 Held로 바꾸면 실수 타입도 계단식으로 이전 값을 유지합니다.

<details><summary>종합 해설</summary>

정답: D. Held 보간으로 실수도 계단식이 됩니다.  
  
왜 그런가요?  
double/float 계열은 기본적으로 선형 보간됩니다. 스테이지 보간 방식을 Held로 바꾸면 실수 타입도 계단식으로 유지됩니다.  
  
기억 팁: 비탈길 대신 계단.  
  
다시 볼 곳: 레슨 「기본값, 타임코드, 타임 샘플」 4단계 '샘플 사이의 값: 보간'

</details>

### Q-D1-237 · 1.6 · Intermediate · 분석 · doc-verified

A lighting artist animated a lamp's intensity in anim.usda, but a stronger fix.usda later authored intensity = 300 as a default. The lamp no longer animates. What is the fix?

> 조명 아티스트가 anim.usda에서 램프 밝기를 애니메이션했지만, 더 강한 fix.usda가 나중에 기본값 intensity = 300을 작성했습니다. 이제 램프가 움직이지 않습니다. 해결책은 무엇입니까?

- **A.** Delete fix.usda's default / fix.usda의 기본값을 지운다 ✅
  - [정답] 강한 레이어의 기본값이 약한 레이어의 타임 샘플을 가리고 있으므로, 그 기본값을 지워야 샘플이 보입니다.
- **B.** Add more samples to anim.usda / anim.usda에 샘플을 더 넣는다
  - [오답 · 함정: 샘플 추가] 약한 쪽에 샘플을 더해도 강한 기본값에 계속 가려집니다.
- **C.** Convert anim.usda to .usdc / anim.usda를 .usdc로 바꾼다
  - [오답 · 함정: 포맷 = 강도] 포맷은 강도에 영향이 없습니다. 정답의 근거: 강한 기본값을 지워야 약한 샘플이 보입니다.
- **D.** Set timeCodesPerSecond to 48 / timeCodesPerSecond를 48로 바꾼다
  - [오답 · 함정: 시간 설정] 초 변환 비율은 가려진 샘플 문제를 풀지 않습니다.

<details><summary>종합 해설</summary>

정답: A. 강한 기본값을 지워야 약한 샘플이 보입니다.  
  
왜 그런가요?  
더 강한 레이어에 기본값만 있으면 약한 레이어의 타임 샘플은 가려집니다. 강한 쪽 오피니언을 지우는 것이 해결책입니다.  
  
기억 팁: 위에서 덮은 메모를 걷어 낸다.  
  
다시 볼 곳: 레슨 「기본값, 타임코드, 타임 샘플」 6단계 '강도와의 관계, 그리고 시뮬레이션과의 차이'

</details>

### Q-D1-238 · 1.6 · Intermediate · 적용 · doc-verified

A shot plays at the default rate. A sensor event is sampled at time code 60. How many seconds into the shot is it?

> 샷이 기본 속도로 재생됩니다. 센서 이벤트가 타임코드 60에 샘플링되어 있습니다. 샷 시작 후 몇 초입니까?

- **A.** 2 seconds / 2.0초
  - [오답 · 함정: 30 기준] 30으로 나눈 결과입니다. 기본값은 24입니다. 정답의 근거: 기본 24로 나누면 2.5초입니다.
- **B.** 2.5 seconds / 2.5초 ✅
  - [정답] timeCodesPerSecond를 작성하지 않으면 기본 24이므로 60 ÷ 24 = 2.5초입니다.
- **C.** 1 second / 1.0초
  - [오답 · 함정: 60 기준] 60fps로 가정한 결과입니다. 기본값은 24입니다.
- **D.** 60 seconds / 60초
  - [오답 · 함정: 타임코드 = 초] 타임코드는 단위 없는 숫자라 초로 환산해야 합니다.

<details><summary>종합 해설</summary>

정답: B. 기본 24로 나누면 2.5초입니다.  
  
왜 그런가요?  
타임코드는 단위가 없는 숫자이며, timeCodesPerSecond(기본 24)로 초와 연결됩니다.  
  
기억 팁: 기본 24를 기억.  
  
다시 볼 곳: 레슨 「기본값, 타임코드, 타임 샘플」 5단계 '타임코드와 초'

</details>

### Q-D1-239 · 1.6 · Intermediate · 이해 · doc-verified

A double attribute has samples {0: 10.0, 48: 20.0}. What does reading it at time 100 return?

> double 어트리뷰트에 샘플 {0: 10.0, 48: 20.0}이 있습니다. 시간 100에서 읽으면 무엇이 나옵니까?

- **A.** None
  - [오답 · 함정: 범위 밖 = 없음] 마지막 샘플 이후에도 값이 있습니다. 마지막 값이 유지됩니다.
- **B.** 30.8
  - [오답 · 함정: 직선 연장] 샘플 범위 밖으로 직선을 연장하지 않습니다. 경계 값이 유지됩니다.
- **C.** 20.0 ✅
  - [정답] 마지막 샘플 이후에는 경계 값이 유지되므로 마지막 샘플 값 20.0이 나옵니다.
- **D.** 10.0
  - [오답 · 함정: 처음으로 복귀] 처음 값으로 돌아가지 않습니다. 마지막 값이 유지됩니다.

<details><summary>종합 해설</summary>

정답: C. 마지막 샘플 이후는 마지막 값입니다.  
  
왜 그런가요?  
첫 샘플 이전과 마지막 샘플 이후에는 경계 값이 유지됩니다. 샘플 밖으로 연장 계산하지 않습니다.  
  
기억 팁: 끝난 뒤엔 끝값.  
  
다시 볼 곳: 레슨 「기본값, 타임코드, 타임 샘플」 4단계 '샘플 사이의 값: 보간'

</details>

### Q-D1-240 · 1.6 · Intermediate · 분석 · doc-verified

A simulation team proposes storing 'apply 5 N of force at frame 30' as a time sample, expecting USD to push the box at frame 30. What is the problem?

> 시뮬레이션 팀이 '30프레임에 5N의 힘을 가한다'를 타임 샘플로 저장하고, USD가 30프레임에 상자를 밀어 줄 것으로 기대합니다. 무엇이 문제입니까?

- **A.** Frame 30 is outside the playback range / 30프레임이 재생 범위 밖이다
  - [오답 · 함정: 범위] 재생 범위와 관계없이 USD는 힘을 적용하지 않습니다. 정답의 근거: 타임 샘플은 기록이지 시뮬레이션 명령이 아닙니다.
- **B.** Forces need a default, not a sample / 힘은 샘플이 아니라 기본값이어야 한다
  - [오답 · 함정: 기본값 필요] 기본값으로 바꿔도 USD가 상자를 밀지는 않습니다.
- **C.** A sample is a value, not a command / 샘플은 명령이 아니라 값이다 ✅
  - [정답] 타임 샘플은 기록된 값일 뿐 물리 시뮬레이션 명령이 아닙니다. 힘을 적용하는 것은 런타임입니다.
- **D.** Samples only work for string attributes / 샘플은 string 어트리뷰트에서만 된다
  - [오답 · 함정: 타입 제한] 모든 어트리뷰트 타입이 샘플을 가질 수 있습니다. 정답의 근거: 타임 샘플은 기록이지 시뮬레이션 명령이 아닙니다.

<details><summary>종합 해설</summary>

정답: C. 타임 샘플은 기록이지 시뮬레이션 명령이 아닙니다.  
  
왜 그런가요?  
타임 샘플은 '기록된 값'일 뿐, 물리 시뮬레이션 명령이 아닙니다. 그 값을 읽어 힘을 계산하는 것은 런타임의 몫입니다.  
  
기억 팁: 녹화본은 장면을 바꾸지 않는다.  
  
다시 볼 곳: 레슨 「기본값, 타임코드, 타임 샘플」 6단계 '강도와의 관계, 그리고 시뮬레이션과의 차이'

</details>

### Q-D1-241 · 1.6 · Intermediate · 적용 · doc-verified

A tool must read a value that never changes over time, regardless of any animation. Which time should it query?

> 어떤 툴이 애니메이션과 관계없이 시간에 따라 변하지 않는 값을 읽어야 합니다. 어떤 시간으로 질의해야 합니까?

- **A.** The stage's endTimeCode / 스테이지의 마지막 프레임 endTimeCode
  - [오답 · 함정: 마지막 시간] 마지막 재생 시간도 시간이 있는 질의입니다. 정답의 근거: 시간과 무관한 값은 Default 시간으로 질의합니다.
- **B.** Usd.TimeCode(0)
  - [오답 · 함정: 기본값 = 0프레임] 0프레임은 시간이 있는 질의입니다. 샘플이 있으면 그 값이 나옵니다.
- **C.** Usd.TimeCode.Default() ✅
  - [정답] 기본값은 Usd.TimeCode.Default()로 질의하는 시간과 무관한 값입니다.
- **D.** Time 1, the first frame / 재생 첫 프레임인 시간 1
  - [오답 · 함정: 첫 프레임] 어떤 프레임도 Default 시간이 아닙니다. 정답의 근거: 시간과 무관한 값은 Default 시간으로 질의합니다.

<details><summary>종합 해설</summary>

정답: C. 시간과 무관한 값은 Default 시간으로 질의합니다.  
  
왜 그런가요?  
기본값은 Usd.TimeCode.Default()로 질의하는 별도의 값입니다. '기본값 = 0프레임 값'이 아닙니다.  
  
기억 팁: Default = 달력 없는 칸.  
  
다시 볼 곳: 레슨 「기본값, 타임코드, 타임 샘플」 1단계 '두 가지 작성 방식', 2단계 '기본값 ≠ 0프레임 값'

</details>

### Q-D1-242 · 1.6 · Advanced · 분석 · 심화 · code-verified

A weak animation layer keys a fan's speed, and a stronger override layer authors only a default. What does this code print?

> 약한 애니메이션 레이어가 팬 속도에 키를 넣었고, 더 강한 오버라이드 레이어는 기본값만 작성했습니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
anim = Sdf.Layer.CreateAnonymous()
fix = Sdf.Layer.CreateAnonymous()
shot = Usd.Stage.CreateInMemory()
shot.GetRootLayer().subLayerPaths = [fix.identifier, anim.identifier]
shot.SetEditTarget(Usd.EditTarget(anim))
fan = shot.OverridePrim("/Fan").CreateAttribute("rpm", Sdf.ValueTypeNames.Double)
fan.Set(1.0, 0)
fan.Set(9.0, 10)
shot.SetEditTarget(Usd.EditTarget(fix))
fan.Set(1.0)
print(fan.Get(10), fan.Get())
```

- **A.** 1.0 1.0 ✅
  - [정답] 강한 레이어에 기본값만 있으면 약한 레이어의 타임 샘플은 가려집니다. 어느 시간이든 1.0입니다.
- **B.** 9.0 1.0
  - [오답 · 함정: 샘플 우선] 약한 샘플이 강한 기본값을 이기지 않습니다. 정답의 근거: 강한 기본값이 약한 샘플을 가립니다.
- **C.** 5.0 1.0
  - [오답 · 함정: 보간 유지] 약한 쪽 샘플은 가려져 보간에도 쓰이지 않습니다. 정답의 근거: 강한 기본값이 약한 샘플을 가립니다.
- **D.** 9.0 None
  - [오답 · 함정: 강도 무시] 강한 레이어의 기본값이 Default 질의와 숫자 시간 질의 모두에 쓰입니다.

<details><summary>종합 해설</summary>

정답: A. 강한 기본값이 약한 샘플을 가립니다.  
  
왜 그런가요?  
더 강한 레이어에 기본값만 있으면, 약한 레이어의 타임 샘플은 가려집니다. 그래서 시간 10과 Default 질의 모두 강한 쪽 기본값이 나옵니다.  
  
기억 팁: 강한 쪽의 평소 습관이 이긴다.  
  
다시 볼 곳: 레슨 「기본값, 타임코드, 타임 샘플」 6단계 '강도와의 관계, 그리고 시뮬레이션과의 차이'

</details>

### Q-D1-243 · 1.6 · Advanced · 분석 · doc-verified

A layout layer (stronger) keys a robot's x position at {0: 0, 100: 10}. A weaker animation layer keys {50: 99}. A reviewer expects x to spike to 99 at frame 50. What value appears at frame 50, and why?

> 더 강한 레이아웃 레이어가 로봇 x 위치를 {0: 0, 100: 10}으로 키했고, 더 약한 애니메이션 레이어는 {50: 99}를 키했습니다. 리뷰어는 50프레임에서 x가 99로 튈 것으로 기대합니다. 50프레임 값과 이유는 무엇입니까?

- **A.** 0, held from the first strong sample / 0, 첫 강한 샘플에서 유지
  - [오답 · 함정: held 착각] x는 실수라 기본 선형 보간입니다. 이전 값을 유지하지 않습니다.
- **B.** 99, since a sample exists exactly at 50 / 99, 50에 정확히 샘플이 있으므로
  - [오답 · 함정: 샘플 병합] 레이어 간 샘플은 섞이지 않습니다. 약한 쪽의 50 샘플은 쓰이지 않습니다.
- **C.** 52, the average of 5 and 99 / 52, 5와 99의 평균
  - [오답 · 함정: 평균] 오피니언은 평균 내지 않습니다. 정답의 근거: 강한 쪽 샘플만, 그 사이는 선형 보간입니다.
- **D.** 5, from the strong layer's samples only / 5, 강한 레이어 샘플만 쓰므로 ✅
  - [정답] 강한 쪽에 타임 샘플이 있으면 그 샘플만 쓰고 약한 쪽과 섞지 않습니다. 0과 10 사이 선형 보간으로 5입니다.

<details><summary>종합 해설</summary>

정답: D. 강한 쪽 샘플만, 그 사이는 선형 보간입니다.  
  
왜 그런가요?  
강한 쪽에 타임 샘플이 있으면 그 샘플만 쓰고 약한 쪽 샘플과 섞지 않습니다. double/float 계열은 기본적으로 선형 보간되어 50프레임에서 5가 됩니다.  
  
기억 팁: 달력은 한 장, 사이는 비탈길.  
  
다시 볼 곳: 레슨 「기본값, 타임코드, 타임 샘플」 4단계 '샘플 사이의 값: 보간', 6단계 '강도와의 관계, 그리고 시뮬레이션과의 차이'

</details>

### Q-D1-244 · 1.7 · Beginner · 기억 · doc-verified

A trainee compares USD metadata to the label stuck on a parcel. Which description of metadata fits that comparison?

> 교육생이 USD 메타데이터를 택배 상자에 붙은 송장에 비유합니다. 이 비유에 맞는 메타데이터 설명은 무엇입니까?

- **A.** Only comments that tools always ignore / 툴이 항상 무시하는 주석일 뿐
  - [오답 · 함정: 단순 주석] 메타데이터는 단순 주석이 아닙니다. 컴포지션과 해석에 영향을 주는 필드가 있습니다.
- **B.** Data about data, on any scene level / 데이터에 대한 데이터 ✅
  - [정답] 메타데이터는 '데이터에 대한 데이터'이며 레이어, 프림, 프로퍼티 모두 가질 수 있습니다.
- **C.** Time samples stored on a separate layer / 별도 레이어에 저장된 타임 샘플
  - [오답 · 함정: 샘플 = 메타데이터] 메타데이터는 타임 샘플을 가질 수 없습니다.
- **D.** Values that exist only on the root layer / 루트 레이어에만 있는 값
  - [오답 · 함정: 루트 전용] 프림과 프로퍼티도 메타데이터를 가집니다. 루트 레이어만이 아닙니다.

<details><summary>종합 해설</summary>

정답: B. 메타데이터 = 데이터에 대한 데이터입니다.  
  
왜 그런가요?  
메타데이터는 '데이터에 대한 데이터'이며 레이어, 프림, 프로퍼티 모두 가질 수 있습니다. 해석과 컴포지션에 직접 영향을 주는 필드도 있습니다.  
  
기억 팁: 택배 송장 = 메타데이터.  
  
다시 볼 곳: 레슨 「메타데이터」 핵심 먼저: 3줄 요약

</details>

### Q-D1-245 · 1.7 · Beginner · 기억 · doc-verified

If a layer does not author metersPerUnit, what does UsdGeom assume?

> 레이어에 metersPerUnit이 작성되어 있지 않으면 UsdGeom은 무엇을 가정합니까?

- **A.** No value; the stage fails / 값 없음, 스테이지 실패
  - [오답 · 함정: 실패] 작성하지 않아도 폴백 값이 있어 실패하지 않습니다. 정답의 근거: metersPerUnit 폴백은 0.01(센티미터)입니다.
- **B.** 1.0 (meters) / 1.0(미터)
  - [오답 · 함정: 미터 가정] 로봇 분야에서 흔히 미터를 쓰지만 폴백은 0.01입니다. 미터를 쓰려면 1을 작성해야 합니다.
- **C.** 0.001 (millimeters) / 0.001(밀리미터)
  - [오답 · 함정: 밀리미터] 폴백은 0.001이 아니라 0.01입니다. 정답의 근거: metersPerUnit 폴백은 0.01(센티미터)입니다.
- **D.** 0.01 (centimeters) / 0.01(센티미터) ✅
  - [정답] metersPerUnit을 작성하지 않으면 UsdGeom 폴백은 0.01, 즉 1단위가 1센티미터입니다.

<details><summary>종합 해설</summary>

정답: D. metersPerUnit 폴백은 0.01(센티미터)입니다.  
  
왜 그런가요?  
metersPerUnit을 작성하지 않으면 UsdGeom 폴백은 0.01, 즉 센티미터입니다. 미터 단위 로봇이라면 1을 명시해야 합니다.  
  
기억 팁: 안 적으면 센티미터.  
  
다시 볼 곳: 레슨 「메타데이터」 3단계 '메타데이터는 단순한 주석이 아니다'

</details>

### Q-D1-246 · 1.7 · Beginner · 이해 · doc-verified

A file-wide setting must apply to every prim in robot.usda. Which field is written once on the layer itself?

> robot.usda의 모든 프림에 적용되는 파일 전체 설정이 필요합니다. 레이어 자체에 한 번 적는 필드는 무엇입니까?

- **A.** upAxis ✅
  - [정답] upAxis는 defaultPrim, metersPerUnit, timeCodesPerSecond와 함께 레이어 메타데이터입니다.
- **B.** kind
  - [오답 · 함정: 프림 메타데이터] kind는 프림의 모델 계층을 나타내는 프림 메타데이터입니다. 레이어 메타데이터가 아닙니다.
- **C.** active
  - [오답 · 함정: 프림 메타데이터] active는 프림을 비활성화하는 프림 메타데이터입니다. 레이어에 적지 않습니다.
- **D.** instanceable
  - [오답 · 함정: 프림 메타데이터] instanceable도 프림 메타데이터입니다. 레이어 전체에 대한 값이 아닙니다.

<details><summary>종합 해설</summary>

정답: A. upAxis는 레이어 메타데이터입니다.  
  
왜 그런가요?  
레이어 메타데이터에는 defaultPrim, upAxis(Y 또는 Z), metersPerUnit, timeCodesPerSecond, startTimeCode/endTimeCode 등이 있습니다. kind·active·instanceable은 프림 메타데이터입니다.  
  
기억 팁: 파일 전체 규칙 = 레이어 메타데이터.  
  
다시 볼 곳: 레슨 「메타데이터」 1단계 '레이어 메타데이터', 2단계 '프림과 프로퍼티 메타데이터'

</details>

### Q-D1-247 · 1.7 · Beginner · 이해 · doc-verified

Why should a cylinder's changing air pressure not be stored as metadata?

> 실린더의 변하는 공기 압력을 메타데이터로 저장하면 안 되는 이유는 무엇입니까?

- **A.** Pressure is a layer-only value / 압력은 레이어 전용 값이다
  - [오답 · 함정: 레이어 전용] 압력은 프림의 어트리뷰트로 두는 값입니다. 레이어 전용이 아닙니다.
- **B.** Metadata cannot store numbers / 메타데이터는 숫자를 저장할 수 없다
  - [오답 · 함정: 숫자 불가] 메타데이터도 metersPerUnit처럼 숫자를 담습니다. 문제는 시간 변화입니다.
- **C.** Metadata cannot hold time samples / 메타데이터는 타임 샘플 불가 ✅
  - [정답] 시간에 따라 변하는 값은 메타데이터가 아니라 타임 샘플이 있는 어트리뷰트로 작성해야 합니다.
- **D.** Metadata is deleted on save / 메타데이터는 저장할 때 지워진다
  - [오답 · 함정: 저장 삭제] 메타데이터는 저장됩니다. 시간 변화를 담을 수 없을 뿐입니다.

<details><summary>종합 해설</summary>

정답: C. 시간에 따라 변하는 값은 어트리뷰트에 둡니다.  
  
왜 그런가요?  
메타데이터는 타임 샘플을 가질 수 없습니다. 시간에 따라 변하는 값(예: 공압 실린더 압력)은 메타데이터가 아니라 타임 샘플이 있는 어트리뷰트로 작성해야 합니다.  
  
기억 팁: 송장에는 계속 바뀌는 값을 적지 않는다.  
  
다시 볼 곳: 레슨 「메타데이터」 4단계 '메타데이터는 타임 샘플을 가질 수 없다'

</details>

### Q-D1-248 · 1.7 · Beginner · 기억 · doc-verified

An asset browser lists only prims tagged as component or assembly. Which metadata field does it read?

> 에셋 브라우저가 component나 assembly로 표시된 프림만 목록에 보여 줍니다. 어떤 메타데이터 필드를 읽습니까?

- **A.** active
  - [오답 · 함정: 활성화] active는 프림의 활성화 여부입니다. 모델 계층을 분류하지 않습니다.
- **B.** kind ✅
  - [정답] kind는 component, assembly, group, subcomponent처럼 모델 계층을 분류하는 프림 메타데이터입니다.
- **C.** upAxis
  - [오답 · 함정: 레이어 메타데이터] upAxis는 레이어의 위쪽 축입니다. 프림 분류가 아닙니다.
- **D.** purpose
  - [오답 · 함정: 용도] purpose는 렌더·프록시 같은 용도 구분입니다. 모델 계층은 kind입니다.

<details><summary>종합 해설</summary>

정답: B. 모델 계층 분류는 kind입니다.  
  
왜 그런가요?  
프림 메타데이터에는 kind(component/assembly 등 모델 계층), active, instanceable, apiSchemas 등이 있습니다.  
  
기억 팁: kind = 어떤 종류의 모델인가.  
  
다시 볼 곳: 레슨 「메타데이터」 2단계 '프림과 프로퍼티 메타데이터', 핵심 용어

</details>

### Q-D1-249 · 1.7 · Beginner · 이해 · doc-verified

A prim /Cell/Robot is set to active = false. What happens to its child /Cell/Robot/Arm on the stage?

> /Cell/Robot 프림이 active = false로 지정되었습니다. 스테이지에서 자식 /Cell/Robot/Arm은 어떻게 됩니까?

- **A.** It stays visible on its own / 자식은 그대로 남는다
  - [오답 · 함정: 자식 유지] 비활성화는 아래 자식까지 함께 빠지게 합니다. 정답의 근거: 비활성 프림은 자식까지 함께 빠집니다.
- **B.** It is also removed from the stage / 자식도 스테이지에서 빠진다 ✅
  - [정답] active = false로 지정한 프림은 그 아래 자식까지 스테이지에서 빠집니다.
- **C.** It is permanently deleted from disk / 디스크에서 영구 삭제된다
  - [오답 · 함정: 영구 삭제] 적어 둔 오피니언은 지워지지 않습니다. 다시 true로 바꾸면 돌아옵니다.
- **D.** It becomes the new root prim / 새 루트 프림이 된다
  - [오답 · 함정: 승격] 자식이 루트로 올라가지 않습니다. 함께 빠집니다. 정답의 근거: 비활성 프림은 자식까지 함께 빠집니다.

<details><summary>종합 해설</summary>

정답: B. 비활성 프림은 자식까지 함께 빠집니다.  
  
왜 그런가요?  
active = false로 지정한 프림은 그 아래 자식까지 스테이지에서 빠지지만, 적어 둔 오피니언은 지워지지 않아 다시 true로 바꾸면 돌아옵니다.  
  
기억 팁: 스위치를 끄면 아래 층 불도 꺼진다.  
  
다시 볼 곳: 레슨 「메타데이터」 2단계 '프림과 프로퍼티 메타데이터'

</details>

### Q-D1-250 · 1.7 · Intermediate · 분석 · doc-verified

A robot built in meters appears 100 times too large in another team's stage. Which metadata issue best explains this?

> 미터 단위로 만든 로봇이 다른 팀 스테이지에서 100배 크게 보입니다. 어떤 메타데이터 문제가 가장 잘 설명합니까?

- **A.** The kind is set to assembly / kind가 assembly로 되어 있다
  - [오답 · 함정: kind] kind는 모델 계층 분류입니다. 크기 해석을 바꾸지 않습니다.
- **B.** Mismatched metersPerUnit / 파일 간 metersPerUnit 불일치 ✅
  - [정답] upAxis와 metersPerUnit이 틀리면 로봇이 누워 있거나 100배 크게 보일 수 있습니다. 미터와 센티미터 차이가 100배입니다.
- **C.** The prim is marked instanceable / 프림이 instanceable로 표시되었다
  - [오답 · 함정: 인스턴스] 인스턴싱은 공유 방식입니다. 단위 해석과 관계없습니다.
- **D.** customData lists the wrong author / customData에 작성자가 틀리게 적혔다
  - [오답 · 함정: customData] customData는 툴이 계산에 쓰지 않는 기록입니다. 크기와 관계없습니다.

<details><summary>종합 해설</summary>

정답: B. 100배 차이는 metersPerUnit 불일치 신호입니다.  
  
왜 그런가요?  
메타데이터는 단순한 주석이 아닙니다. upAxis와 metersPerUnit이 틀리면 로봇이 누워 있거나 100배 크게 보일 수 있습니다.  
  
기억 팁: 100배 = 미터와 센티미터.  
  
다시 볼 곳: 레슨 「메타데이터」 3단계 '메타데이터는 단순한 주석이 아니다'

</details>

### Q-D1-251 · 1.7 · Intermediate · 분석 · doc-verified

A robot authored with Z-up appears lying on its side in a Y-up scene. What should the team check first?

> Z-up으로 작성한 로봇이 Y-up 장면에서 옆으로 누워 보입니다. 팀이 가장 먼저 확인할 것은 무엇입니까?

- **A.** The layer's file format / 레이어의 파일 포맷
  - [오답 · 함정: 포맷] 포맷은 해석 방향을 바꾸지 않습니다. 정답의 근거: 누워 보이면 upAxis를 확인합니다.
- **B.** The robot's kind value / 로봇의 kind 값
  - [오답 · 함정: kind] kind는 방향 해석과 관계없습니다. 정답의 근거: 누워 보이면 upAxis를 확인합니다.
- **C.** The timeCodesPerSecond value / timeCodesPerSecond 값
  - [오답 · 함정: 시간 설정] 시간 변환 비율은 축 방향과 관계없습니다. 정답의 근거: 누워 보이면 upAxis를 확인합니다.
- **D.** Both files' upAxis metadata / 두 파일의 upAxis 레이어 메타데이터 ✅
  - [정답] upAxis가 맞지 않으면 로봇이 누워 보일 수 있습니다. 메타데이터가 해석에 직접 영향을 줍니다.

<details><summary>종합 해설</summary>

정답: D. 누워 보이면 upAxis를 확인합니다.  
  
왜 그런가요?  
레이어 메타데이터의 upAxis는 Y 또는 Z입니다. upAxis와 metersPerUnit이 틀리면 로봇이 누워 있거나 100배 크게 보일 수 있습니다.  
  
기억 팁: 누웠다 = 축 문제.  
  
다시 볼 곳: 레슨 「메타데이터」 1단계 '레이어 메타데이터', 3단계 '메타데이터는 단순한 주석이 아니다'

</details>

### Q-D1-252 · 1.7 · Intermediate · 적용 · doc-verified

A team wants to record which engineer calibrated each robot. No tool computes with it, and it never changes over time. Where should it go?

> 팀이 로봇마다 보정한 엔지니어를 기록하려 합니다. 어떤 툴도 이 값으로 계산하지 않고 시간에 따라 바뀌지도 않습니다. 어디에 두어야 합니까?

- **A.** The upAxis metadata / 레이어의 upAxis 메타데이터
  - [오답 · 함정: 기존 필드 재사용] upAxis는 축 해석용 필드입니다. 다른 뜻을 담으면 해석이 깨집니다.
- **B.** A time-sampled attribute / 타임 샘플이 있는 어트리뷰트
  - [오답 · 함정: 샘플] 시간에 따라 바뀌지 않으므로 타임 샘플이 필요 없습니다.
- **C.** customData (agreed key) / customData(합의된 키) ✅
  - [정답] 프로젝트 고유 주석은 customData에 팀이 합의한 키로 기록합니다. 계산에 쓰지 않는 정보에 알맞습니다.
- **D.** The prim's kind value / 프림의 kind 메타데이터 값
  - [오답 · 함정: kind 재사용] kind는 모델 계층 분류용입니다. 사람 이름을 담는 곳이 아닙니다.

<details><summary>종합 해설</summary>

정답: C. 계산에 안 쓰는 프로젝트 기록은 customData입니다.  
  
왜 그런가요?  
프로젝트 고유 주석은 customData에 팀이 합의한 키로 기록합니다. 시간에 따라 변하지 않고 어떤 툴도 계산에 쓰지 않는 정보(예: 보정 담당자 이름)에 알맞습니다.  
  
기억 팁: 자유 메모 칸 = customData.  
  
다시 볼 곳: 레슨 「메타데이터」 5단계 '프로젝트 고유 기록은 customData'

</details>

### Q-D1-253 · 1.7 · Intermediate · 분석 · doc-verified

A manager adds customData = { approved: true } to an asset and assumes unapproved users can no longer change it. What is wrong?

> 관리자가 에셋에 customData = { approved: true }를 넣고, 이제 승인받지 않은 사용자가 바꿀 수 없다고 가정합니다. 무엇이 틀렸습니까?

- **A.** approved must be stored as kind / approved는 kind로 저장해야 한다
  - [오답 · 함정: kind] kind는 모델 계층 분류입니다. 권한을 강제하지 않습니다.
- **B.** It records; it enforces nothing / 기록일 뿐 강제하지 않는다 ✅
  - [정답] customData에 'approved: true'를 적는다고 실제 승인 절차나 접근 제어가 강제되지는 않습니다.
- **C.** It works only in .usdz packages / .usdz 패키지에서만 동작한다
  - [오답 · 함정: 포맷] 포맷과 관계없이 customData는 강제력이 없습니다.
- **D.** Nothing; USD enforces the flag / 문제없다. USD가 플래그를 강제한다
  - [오답 · 함정: USD 강제] USD는 customData 값을 권한으로 해석하지 않습니다.

<details><summary>종합 해설</summary>

정답: B. customData는 기록이지 권한 장치가 아닙니다.  
  
왜 그런가요?  
단, customData에 'approved: true'를 적는다고 실제 승인 절차나 접근 제어가 강제되지는 않습니다. 승인과 권한은 파이프라인 도구가 맡아야 합니다.  
  
기억 팁: 메모는 자물쇠가 아니다.  
  
다시 볼 곳: 레슨 「메타데이터」 5단계 '프로젝트 고유 기록은 customData'

</details>

### Q-D1-254 · 1.7 · Intermediate · 적용 · doc-verified

A shot references robot.usd without naming a prim path. Which metadata in robot.usd decides which prim is brought in?

> 샷이 프림 경로를 지정하지 않고 robot.usd를 레퍼런스합니다. robot.usd의 어떤 메타데이터가 가져올 프림을 정합니까?

- **A.** defaultPrim ✅
  - [정답] defaultPrim은 프림 경로 없이 레퍼런스될 때 사용될 루트 프림입니다.
- **B.** metersPerUnit
  - [오답 · 함정: 단위 메타데이터] metersPerUnit은 단위 해석입니다. 레퍼런스 대상 프림을 정하지 않습니다.
- **C.** instanceable
  - [오답 · 함정: 인스턴싱] instanceable은 인스턴스 공유 여부입니다. 레퍼런스 대상을 고르지 않습니다.
- **D.** active
  - [오답 · 함정: 활성화] active는 프림을 켜고 끕니다. 레퍼런스 대상 지정이 아닙니다.

<details><summary>종합 해설</summary>

정답: A. 경로 없는 레퍼런스는 defaultPrim을 씁니다.  
  
왜 그런가요?  
레이어 메타데이터 defaultPrim은 레퍼런스 시 기본 대상 프림입니다. 프림 경로 없이 레퍼런스될 때 사용될 루트 프림을 가리킵니다.  
  
기억 팁: defaultPrim = 대표 출입문.  
  
다시 볼 곳: 레슨 「메타데이터」 1단계 '레이어 메타데이터', 핵심 용어

</details>

### Q-D1-255 · 1.7 · Advanced · 분석 · 심화 · code-verified

A new stage is created with no unit metadata. What does this code print?

> 단위 메타데이터 없이 새 스테이지를 만들었습니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, UsdGeom
cell = Usd.Stage.CreateInMemory()
print(UsdGeom.GetStageMetersPerUnit(cell), cell.HasAuthoredMetadata("metersPerUnit"))
```

- **A.** 1.0 False
  - [오답 · 함정: 미터 가정] 폴백은 1.0이 아니라 0.01(센티미터)입니다. 정답의 근거: 작성하지 않으면 0.01이 폴백입니다.
- **B.** 0.01 False ✅
  - [정답] 작성하지 않은 metersPerUnit은 UsdGeom 폴백 0.01이 나오고, 작성 여부를 묻는 HasAuthoredMetadata는 False입니다.
- **C.** 0.01 True
  - [오답 · 함정: 폴백 = 작성] 폴백 값은 작성된 메타데이터가 아닙니다. 정답의 근거: 작성하지 않으면 0.01이 폴백입니다.
- **D.** None False
  - [오답 · 함정: 값 없음] 작성하지 않아도 UsdGeom 폴백 값이 돌아옵니다.

<details><summary>종합 해설</summary>

정답: B. 작성하지 않으면 0.01이 폴백입니다.  
  
왜 그런가요?  
metersPerUnit을 작성하지 않으면 UsdGeom 폴백은 0.01, 즉 센티미터입니다. 미터로 만든 에셋이라면 이 값을 명시해야 크기가 맞습니다.  
  
기억 팁: 안 적으면 센티미터.  
  
다시 볼 곳: 레슨 「메타데이터」 3단계 '메타데이터는 단순한 주석이 아니다'

</details>

### Q-D1-256 · 1.7 · Advanced · 분석 · 심화 · code-verified

An operator deactivates a robot's arm for a review and later reactivates it. What does this code print?

> 운영자가 리뷰를 위해 로봇 팔을 비활성화했다가 나중에 다시 활성화합니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd
review = Usd.Stage.CreateInMemory()
for path in ["/Robot", "/Robot/Arm", "/Robot/Arm/Tip"]:
    review.DefinePrim(path)
arm = review.GetPrimAtPath("/Robot/Arm")
arm.SetActive(False)
visible = [str(p.GetPath()) for p in review.Traverse()]
arm.SetActive(True)
print(visible, len(list(review.Traverse())))
```

- **A.** ['/Robot', '/Robot/Arm'] 3
  - [오답 · 함정: 비활성 = 숨김] 비활성 프림은 순회에서 빠집니다. 숨김과 다릅니다.
- **B.** ['/Robot', '/Robot/Arm/Tip'] 3
  - [오답 · 함정: 자식 유지] 비활성 프림의 자식도 함께 빠집니다. Tip만 남지 않습니다.
- **C.** ['/Robot'] 1
  - [오답 · 함정: 영구 삭제] 오피니언은 지워지지 않아 다시 활성화하면 돌아옵니다.
- **D.** ['/Robot'] 3 ✅
  - [정답] active = false인 동안 팔과 그 자식이 빠지고, 다시 true로 바꾸면 세 프림이 모두 돌아옵니다.

<details><summary>종합 해설</summary>

정답: D. 비활성화는 자식까지 빼고, 되돌리면 복원됩니다.  
  
왜 그런가요?  
active = false로 지정한 프림은 그 아래 자식까지 스테이지에서 빠지지만, 적어 둔 오피니언은 지워지지 않아 다시 true로 바꾸면 돌아옵니다.  
  
기억 팁: 스위치를 다시 켜면 그대로.  
  
다시 볼 곳: 레슨 「메타데이터」 2단계 '프림과 프로퍼티 메타데이터'

</details>

### Q-D1-257 · 1.7 · Advanced · 분석 · doc-verified

A pipeline stores a robot's battery level per frame in customData because 'metadata is easy to read'. Reviewers see one fixed value. Which redesign is correct?

> 파이프라인이 '메타데이터가 읽기 쉽다'며 로봇의 프레임별 배터리 잔량을 customData에 저장합니다. 리뷰어에게는 고정된 값 하나만 보입니다. 올바른 재설계는 무엇입니까?

- **A.** Use a time-sampled battery attribute / 타임 샘플이 있는 배터리 어트리뷰트를 쓴다 ✅
  - [정답] 메타데이터는 타임 샘플을 가질 수 없으므로 프레임별로 변하는 값은 어트리뷰트의 타임 샘플로 작성합니다.
- **B.** Write one customData key per frame / 프레임마다 customData 키를 하나씩 만든다
  - [오답 · 함정: 키 늘리기] 키를 늘려도 시간 축 의미가 없어 툴이 애니메이션으로 해석하지 않습니다.
- **C.** Move the value into layer metadata / 값을 레이어 메타데이터로 옮긴다
  - [오답 · 함정: 레이어 이동] 레이어 메타데이터도 타임 샘플을 가질 수 없습니다.
- **D.** Set the robot's kind to animated / 로봇 kind를 animated로 바꾼다
  - [오답 · 함정: kind] kind는 모델 계층 분류이며 그런 값이 시간 변화를 만들지 않습니다.

<details><summary>종합 해설</summary>

정답: A. 시간에 따라 변하는 값은 어트리뷰트 타임 샘플로 둡니다.  
  
왜 그런가요?  
메타데이터는 타임 샘플을 가질 수 없습니다. 시간에 따라 변하는 값은 메타데이터가 아니라 타임 샘플이 있는 어트리뷰트로 작성해야 합니다.  
  
기억 팁: 변하는 값 = 어트리뷰트.  
  
다시 볼 곳: 레슨 「메타데이터」 4단계 '메타데이터는 타임 샘플을 가질 수 없다'

</details>

### Q-D1-258 · 1.7 · Beginner · 기억 · doc-verified

Which of these is property metadata?

> 다음 중 프로퍼티 메타데이터는 무엇입니까?

- **A.** instanceable
  - [오답 · 함정: 프림 메타데이터] instanceable은 프림 메타데이터입니다. 프로퍼티 메타데이터가 아닙니다.
- **B.** defaultPrim
  - [오답 · 함정: 레이어 메타데이터] defaultPrim은 레이어 메타데이터입니다. 프로퍼티에 붙지 않습니다.
- **C.** metersPerUnit
  - [오답 · 함정: 레이어 메타데이터] metersPerUnit은 파일 전체 단위를 정하는 레이어 메타데이터입니다.
- **D.** interpolation ✅
  - [정답] 프로퍼티 메타데이터에는 documentation, customData, interpolation 등이 있습니다.

<details><summary>종합 해설</summary>

정답: D. interpolation은 프로퍼티 메타데이터입니다.  
  
왜 그런가요?  
레이어 메타데이터(defaultPrim, upAxis, metersPerUnit), 프림 메타데이터(kind, active, instanceable), 프로퍼티 메타데이터(documentation, customData, interpolation)를 구분합니다.  
  
기억 팁: 어디에 붙는지로 구분.  
  
다시 볼 곳: 레슨 「메타데이터」 1단계 '레이어 메타데이터', 2단계 '프림과 프로퍼티 메타데이터'

</details>

### Q-D1-259 · 1.7 · Beginner · 이해 · doc-verified

Which statement shows that metadata is more than a simple comment?

> 메타데이터가 단순한 주석 이상이라는 것을 보여 주는 설명은 무엇입니까?

- **A.** Variant selections alter composition / 배리언트 선택과 active가 합성을 바꾼다 ✅
  - [정답] 레퍼런스, 배리언트 선택, instanceable, active처럼 컴포지션이나 해석에 직접 영향을 주는 필드가 있습니다.
- **B.** Tools always skip metadata when loading / 툴은 로드할 때 항상 메타데이터를 건너뛴다
  - [오답 · 함정: 무시됨] 툴은 metersPerUnit, upAxis 같은 메타데이터로 장면을 해석합니다.
- **C.** Metadata can only hold free text / 메타데이터는 자유 텍스트만 담는다
  - [오답 · 함정: 텍스트 전용] 메타데이터는 숫자, 토큰, 목록, 딕셔너리 등 여러 값을 담습니다.
- **D.** Metadata exists only in .usda files / 메타데이터는 .usda 파일에만 있다
  - [오답 · 함정: 포맷 전용] 포맷과 관계없이 메타데이터는 같은 내용으로 저장됩니다.

<details><summary>종합 해설</summary>

정답: A. 합성과 해석을 바꾸는 메타데이터가 있습니다.  
  
왜 그런가요?  
메타데이터는 단순한 주석이 아닙니다. 레퍼런스, 배리언트 선택, instanceable, active처럼 컴포지션이나 해석에 직접 영향을 주는 필드가 있습니다.  
  
기억 팁: 송장의 '이쪽이 위'는 실제로 놓는 방향을 바꾼다.  
  
다시 볼 곳: 레슨 「메타데이터」 3단계 '메타데이터는 단순한 주석이 아니다'

</details>

### Q-D1-260 · 1.7 · Beginner · 기억 · doc-verified

An exam option mentions customData on a prim. Which description of customData would make that option accurate?

> 시험 선택지에 프림의 customData가 나옵니다. 그 선택지가 맞으려면 customData를 어떻게 설명해야 합니까?

- **A.** An attribute with time samples / 타임 샘플이 있는 어트리뷰트
  - [오답 · 함정: 샘플] customData는 메타데이터라 타임 샘플을 가질 수 없습니다.
- **B.** A required schema for all prims / 모든 프림에 필요한 스키마
  - [오답 · 함정: 필수 스키마] customData는 스키마가 아닙니다. 선택적으로 쓰는 자유 기록입니다.
- **C.** A user-defined key-value dict / 사용자 정의 키-값 딕셔너리 ✅
  - [정답] customData는 팀이 합의한 키로 남기는 사용자 정의 키-값 딕셔너리 메타데이터입니다.
- **D.** A permission system for assets / 에셋 권한 시스템
  - [오답 · 함정: 권한] customData는 승인이나 접근 제어를 강제하지 않습니다.

<details><summary>종합 해설</summary>

정답: C. customData = 사용자 정의 키-값 기록입니다.  
  
왜 그런가요?  
customData는 사용자 정의 키-값 딕셔너리 메타데이터입니다. 프로젝트 고유 주석은 customData에 팀이 합의한 키로 기록합니다.  
  
기억 팁: custom = 우리 팀 전용 칸.  
  
다시 볼 곳: 레슨 「메타데이터」 5단계 '프로젝트 고유 기록은 customData'

</details>

### Q-D1-261 · 1.7 · Beginner · 이해 · doc-verified

robot.usd has two root prims, /Robot and /Spare. The team wants path-less references to bring in /Robot. What should they author in robot.usd?

> robot.usd에 루트 프림 /Robot과 /Spare가 있습니다. 팀은 경로 없는 레퍼런스가 /Robot을 가져오길 원합니다. robot.usd에 무엇을 작성해야 합니까?

- **A.** defaultPrim = "Robot" ✅
  - [정답] defaultPrim은 프림 경로 없이 레퍼런스될 때 사용될 루트 프림입니다.
- **B.** kind = "Robot" on /Robot / /Robot에 kind = "Robot"
  - [오답 · 함정: kind] kind는 component 같은 모델 계층 분류입니다. 레퍼런스 대상을 정하지 않습니다.
- **C.** active = false on /Spare / /Spare에 active = false
  - [오답 · 함정: 비활성화] 비활성화는 /Spare를 빼지만 경로 없는 레퍼런스의 대상을 지정하지 않습니다.
- **D.** customData = { main: "Robot" }
  - [오답 · 함정: customData] customData는 툴이 해석하지 않는 자유 기록입니다. 레퍼런스 대상을 정하지 않습니다.

<details><summary>종합 해설</summary>

정답: A. defaultPrim은 기본 레퍼런스 대상입니다.  
  
왜 그런가요?  
레이어 메타데이터 defaultPrim은 레퍼런스 시 기본 대상 프림으로, 프림 경로 없이 레퍼런스될 때 사용될 루트 프림입니다.  
  
기억 팁: defaultPrim = 대표 출입문.  
  
다시 볼 곳: 레슨 「메타데이터」 핵심 용어

</details>

### Q-D1-262 · 1.7 · Beginner · 기억 · doc-verified

Which value is NOT one of the kind categories listed for the model hierarchy?

> 모델 계층의 kind 분류로 제시된 값이 아닌 것은 무엇입니까?

- **A.** component
  - [오답 · 함정: kind 값] component는 kind 분류 중 하나입니다. 정답이 될 수 없습니다.
- **B.** material ✅
  - [정답] kind 분류는 component, assembly, group, subcomponent입니다. material은 kind 값이 아닙니다.
- **C.** assembly
  - [오답 · 함정: kind 값] assembly는 kind 분류 중 하나입니다. 여러 컴포넌트를 모은 상위 모델입니다.
- **D.** subcomponent
  - [오답 · 함정: kind 값] subcomponent도 kind 분류 중 하나입니다. 컴포넌트 안의 하위 단위입니다.

<details><summary>종합 해설</summary>

정답: B. kind는 component, assembly, group, subcomponent입니다.  
  
왜 그런가요?  
kind는 모델 계층 분류이며 component, assembly, group, subcomponent 같은 값을 씁니다.  
  
기억 팁: kind 넷: 컴포넌트·어셈블리·그룹·서브.  
  
다시 볼 곳: 레슨 「메타데이터」 핵심 용어

</details>

### Q-D1-263 · 1.7 · Intermediate · 적용 · doc-verified

A robotics team builds assets in meters. What should they author so other tools read their sizes correctly?

> 로보틱스 팀이 미터 단위로 에셋을 만듭니다. 다른 툴이 크기를 올바르게 읽도록 무엇을 작성해야 합니까?

- **A.** kind = "meters"
  - [오답 · 함정: kind에 단위] kind는 모델 계층 분류입니다. 단위 값이 아닙니다.
- **B.** metersPerUnit = 0.01
  - [오답 · 함정: 센티미터] 0.01은 센티미터입니다. 미터 에셋이 100배 작게 해석됩니다.
- **C.** upAxis = "M"
  - [오답 · 함정: 축에 단위] upAxis는 Y 또는 Z입니다. 단위를 담지 않습니다.
- **D.** metersPerUnit = 1 ✅
  - [정답] 작성하지 않으면 UsdGeom 폴백 0.01(센티미터)로 해석되므로, 미터 단위면 metersPerUnit = 1을 명시합니다.

<details><summary>종합 해설</summary>

정답: D. 미터 에셋은 metersPerUnit = 1을 명시합니다.  
  
왜 그런가요?  
레이어 메타데이터 metersPerUnit은 1단위가 몇 미터인지입니다. 작성하지 않으면 UsdGeom 폴백은 0.01, 즉 센티미터입니다.  
  
기억 팁: 미터면 1을 적는다.  
  
다시 볼 곳: 레슨 「메타데이터」 1단계 '레이어 메타데이터', 3단계 '메타데이터는 단순한 주석이 아니다'

</details>

### Q-D1-264 · 1.7 · Intermediate · 분석 · doc-verified

An artist disables a heavy machine with active = false to speed up review, then panics that its overrides are 'lost'. What happens when it is set back to true?

> 아티스트가 리뷰 속도를 높이려고 무거운 기계를 active = false로 껐다가, 그 오버라이드가 '사라졌다'고 당황합니다. 다시 true로 바꾸면 어떻게 됩니까?

- **A.** Only the parent returns, not children / 부모만 돌아오고 자식은 아니다
  - [오답 · 함정: 부분 복원] 비활성화가 자식까지 뺀 것처럼, 복원도 자식까지 함께 돌아옵니다.
- **B.** Overrides must be re-authored by hand / 오버라이드를 손으로 다시 작성해야 한다
  - [오답 · 함정: 영구 손실] 오피니언은 지워지지 않았으므로 다시 작성할 필요가 없습니다.
- **C.** The machine and its opinions return / 기계와 그 오피니언이 돌아온다 ✅
  - [정답] 비활성화해도 적어 둔 오피니언은 지워지지 않아 다시 true로 바꾸면 돌아옵니다.
- **D.** It returns with default values only / 기본값만 가진 채 돌아온다
  - [오답 · 함정: 초기화] 작성된 오피니언이 그대로 남아 있어 함께 돌아옵니다. 정답의 근거: active는 끄고 켜는 스위치일 뿐 삭제가 아닙니다.

<details><summary>종합 해설</summary>

정답: C. active는 끄고 켜는 스위치일 뿐 삭제가 아닙니다.  
  
왜 그런가요?  
active = false로 지정한 프림은 그 아래 자식까지 스테이지에서 빠지지만, 적어 둔 오피니언은 지워지지 않아 다시 true로 바꾸면 돌아옵니다.  
  
기억 팁: 전등을 꺼도 가구는 그대로.  
  
다시 볼 곳: 레슨 「메타데이터」 2단계 '프림과 프로퍼티 메타데이터'

</details>

### Q-D1-265 · 1.7 · Beginner · 이해 · doc-verified

On a prim, where is the list of applied API schemas recorded?

> 프림에서 적용된 API 스키마 목록은 어디에 기록됩니까?

- **A.** In upAxis layer metadata / upAxis 레이어 메타데이터
  - [오답 · 함정: 레이어] upAxis는 축 해석용 레이어 메타데이터입니다. 정답의 근거: API 목록은 apiSchemas 프림 메타데이터입니다.
- **B.** In apiSchemas prim metadata / apiSchemas 메타데이터 ✅
  - [정답] apiSchemas는 kind, active, instanceable과 함께 프림 메타데이터입니다.
- **C.** In a time-sampled attribute / 타임 샘플 어트리뷰트
  - [오답 · 함정: 샘플] API 목록은 시간에 따라 변하는 값이 아닙니다. 정답의 근거: API 목록은 apiSchemas 프림 메타데이터입니다.
- **D.** In customData by convention / 관례상 customData
  - [오답 · 함정: customData] customData는 팀 자유 기록입니다. API 적용은 apiSchemas에 기록됩니다.

<details><summary>종합 해설</summary>

정답: B. API 목록은 apiSchemas 프림 메타데이터입니다.  
  
왜 그런가요?  
프림 메타데이터에는 kind, active, instanceable, apiSchemas, 배리언트 선택, assetInfo, customData, documentation 등이 있습니다.  
  
기억 팁: apiSchemas = 프림의 자격증 목록.  
  
다시 볼 곳: 레슨 「메타데이터」 2단계 '프림과 프로퍼티 메타데이터'

</details>

### Q-D1-266 · 1.7 · Intermediate · 적용 · doc-verified

A team wants every attribute of its gripper schema to explain its units in tools' tooltips. Which metadata fits?

> 팀이 그리퍼 스키마의 모든 어트리뷰트가 툴 툴팁에서 단위를 설명하길 원합니다. 어떤 메타데이터가 알맞습니까?

- **A.** documentation per property / documentation 필드 ✅
  - [정답] 프로퍼티 메타데이터 documentation은 그 프로퍼티를 설명하는 글을 담습니다.
- **B.** kind on each attribute / 각 어트리뷰트에 붙인 kind
  - [오답 · 함정: kind] kind는 프림의 모델 계층 분류입니다. 프로퍼티 설명이 아닙니다.
- **C.** upAxis on the gripper prim / 그리퍼 프림에 붙인 upAxis
  - [오답 · 함정: upAxis] upAxis는 레이어의 축 해석입니다. 설명 글이 아닙니다.
- **D.** A time sample per attribute / 어트리뷰트마다 붙인 타임 샘플
  - [오답 · 함정: 샘플] 설명 글은 시간에 따라 바뀌지 않습니다. 샘플이 필요 없습니다.

<details><summary>종합 해설</summary>

정답: A. 프로퍼티 설명은 documentation입니다.  
  
왜 그런가요?  
프로퍼티 메타데이터에는 documentation, customData, interpolation 등이 있습니다. 설명 글은 documentation에 둡니다.  
  
기억 팁: doc = 설명서.  
  
다시 볼 곳: 레슨 「메타데이터」 2단계 '프림과 프로퍼티 메타데이터'

</details>

### Q-D1-267 · 1.7 · Intermediate · 분석 · doc-verified

Two vendors' assets look fine alone, but combined in one stage one robot is 100 times bigger and lying down. Which pair of fields should be aligned?

> 두 공급사의 에셋이 따로는 괜찮지만 한 스테이지에 합치면 한 로봇이 100배 크고 누워 있습니다. 어떤 필드 짝을 맞춰야 합니까?

- **A.** customData and documentation / customData와 documentation
  - [오답 · 함정: 기록 필드] 두 필드는 사람용 기록입니다. 툴이 크기 계산에 쓰지 않습니다.
- **B.** kind and active / kind와 active
  - [오답 · 함정: 프림 분류] kind와 active는 크기·방향 해석을 바꾸지 않습니다.
- **C.** metersPerUnit and upAxis / metersPerUnit과 upAxis ✅
  - [정답] upAxis와 metersPerUnit이 틀리면 로봇이 누워 있거나 100배 크게 보일 수 있습니다.
- **D.** defaultPrim and instanceable / defaultPrim과 instanceable
  - [오답 · 함정: 합성 필드] 레퍼런스 대상과 인스턴싱은 단위·축과 관계없습니다.

<details><summary>종합 해설</summary>

정답: C. 크기·방향 문제는 metersPerUnit과 upAxis입니다.  
  
왜 그런가요?  
메타데이터는 단순한 주석이 아닙니다. upAxis와 metersPerUnit이 틀리면 로봇이 누워 있거나 100배 크게 보일 수 있습니다.  
  
기억 팁: 100배 + 누움 = 단위 + 축.  
  
다시 볼 곳: 레슨 「메타데이터」 3단계 '메타데이터는 단순한 주석이 아니다'

</details>

### Q-D1-268 · 1.7 · Intermediate · 적용 · doc-verified

A gripper's open angle changes every frame, and the team also wants to note who tuned it. How should these two pieces of data be stored?

> 그리퍼의 열림 각도는 매 프레임 바뀌고, 팀은 누가 조정했는지도 기록하려 합니다. 두 데이터를 어떻게 저장해야 합니까?

- **A.** Angle as samples; tuner in customData / 각도는 샘플, 조정자는 customData ✅
  - [정답] 시간에 따라 변하는 각도는 타임 샘플 어트리뷰트에, 바뀌지 않는 기록은 customData에 둡니다.
- **B.** Both in customData / 둘 다 customData
  - [오답 · 함정: 모두 메타데이터] 메타데이터는 타임 샘플을 가질 수 없어 각도 변화를 담지 못합니다.
- **C.** Both as time-sampled attributes / 둘 다 타임 샘플 어트리뷰트
  - [오답 · 함정: 모두 샘플] 조정자 이름은 시간에 따라 바뀌지 않습니다. 샘플로 둘 이유가 없습니다.
- **D.** Angle in customData; tuner as samples / 각도는 customData, 조정자는 샘플
  - [오답 · 함정: 정반대] 두 데이터의 저장 위치가 서로 뒤바뀌었습니다. 정답의 근거: 변하는 값은 어트리뷰트, 고정 기록은 customData입니다.

<details><summary>종합 해설</summary>

정답: A. 변하는 값은 어트리뷰트, 고정 기록은 customData입니다.  
  
왜 그런가요?  
메타데이터는 타임 샘플을 가질 수 없으므로 시간에 따라 변하는 값은 어트리뷰트에 둡니다. 계산에 쓰지 않는 고정 기록(예: 보정 담당자 이름)은 customData가 알맞습니다.  
  
기억 팁: 움직이는 건 어트리뷰트, 이름표는 customData.  
  
다시 볼 곳: 레슨 「메타데이터」 4단계 '메타데이터는 타임 샘플을 가질 수 없다', 5단계 '프로젝트 고유 기록은 customData'

</details>

### Q-D1-269 · 1.7 · Advanced · 분석 · 심화 · code-verified

An asset file holds two root prims and names one as its defaultPrim. A shot references the file without a prim path. What does this code print?

> 에셋 파일에 루트 프림이 둘 있고 그중 하나가 defaultPrim으로 지정되어 있습니다. 샷이 프림 경로 없이 이 파일을 레퍼런스합니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
asset_layer = Sdf.Layer.CreateAnonymous()
asset = Usd.Stage.Open(asset_layer)
asset.DefinePrim("/Bot").CreateAttribute("axes", Sdf.ValueTypeNames.Int).Set(3)
asset.DefinePrim("/Spare").CreateAttribute("axes", Sdf.ValueTypeNames.Int).Set(7)
asset.SetDefaultPrim(asset.GetPrimAtPath("/Bot"))
shot = Usd.Stage.CreateInMemory()
unit = shot.DefinePrim("/Cell/Unit")
unit.GetReferences().AddReference(asset_layer.identifier)
print(unit.GetAttribute("axes").Get())
```

- **A.** 7
  - [오답 · 함정: 다른 루트] /Spare는 defaultPrim이 아니므로 가져오지 않습니다.
- **B.** 3 ✅
  - [정답] 경로 없는 레퍼런스는 defaultPrim인 /Bot을 가져오므로, 그 어트리뷰트 값 3이 보입니다.
- **C.** None
  - [오답 · 함정: 경로 필수] defaultPrim이 있으면 경로 없이도 레퍼런스가 해석됩니다.
- **D.** 10
  - [오답 · 함정: 값 합산] 두 루트 프림의 값을 더하지 않습니다. 한 프림만 가져옵니다.

<details><summary>종합 해설</summary>

정답: B. 경로 없는 레퍼런스는 defaultPrim을 가져옵니다.  
  
왜 그런가요?  
defaultPrim은 프림 경로 없이 레퍼런스될 때 사용될 루트 프림입니다. 그래서 /Cell/Unit에는 /Bot의 내용이 합성됩니다.  
  
기억 팁: 대표 출입문으로 들어온다.  
  
다시 볼 곳: 레슨 「메타데이터」 핵심 용어

</details>

### Q-D1-270 · 1.7 · Advanced · 분석 · 심화 · code-verified

A calibration script records the engineer and kind on a robot prim. What does this code print?

> 보정 스크립트가 로봇 프림에 엔지니어와 kind를 기록합니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Kind
lab = Usd.Stage.CreateInMemory()
robot = lab.DefinePrim("/Lab/Robot")
Usd.ModelAPI(robot).SetKind(Kind.Tokens.component)
robot.SetCustomDataByKey("calibratedBy", "Kim")
print(Usd.ModelAPI(robot).GetKind(), robot.GetCustomDataByKey("calibratedBy"))
```

- **A.** assembly Kim
  - [오답 · 함정: kind 혼동] 코드가 기록한 kind는 component입니다.
- **B.** component None
  - [오답 · 함정: customData 무시] customData도 저장되는 메타데이터입니다. 키로 읽으면 Kim이 나옵니다.
- **C.** component Kim ✅
  - [정답] kind는 모델 계층 분류로 component가 기록되고, customData는 팀이 정한 키-값 딕셔너리로 저장됩니다.
- **D.** None Kim
  - [오답 · 함정: kind 미기록] SetKind로 기록했으므로 kind 값이 있습니다.

<details><summary>종합 해설</summary>

정답: C. kind와 customData 모두 프림 메타데이터로 기록됩니다.  
  
왜 그런가요?  
프림 메타데이터에는 kind(component/assembly 등 모델 계층)와 customData가 있습니다. customData는 프로젝트 고유 주석을 팀이 합의한 키로 기록하는 곳입니다.  
  
기억 팁: 분류표와 이름표를 함께.  
  
다시 볼 곳: 레슨 「메타데이터」 2단계 '프림과 프로퍼티 메타데이터', 5단계 '프로젝트 고유 기록은 customData'

</details>

### Q-D1-271 · 1.7 · Advanced · 분석 · doc-verified

A studio's release checklist says: 'Mark finished assets with customData approved=true; the pipeline will then block edits.' An audit finds edited 'approved' assets. What is the root cause?

> 스튜디오의 출시 체크리스트에 '완료된 에셋은 customData approved=true로 표시하면 파이프라인이 편집을 막는다'고 적혀 있습니다. 감사에서 'approved' 에셋이 편집된 것이 발견됩니다. 근본 원인은 무엇입니까?

- **A.** customData resets when saved / customData는 저장 시 초기화된다
  - [오답 · 함정: 초기화] customData는 저장됩니다. 강제력이 없을 뿐입니다.
- **B.** approved must be time-sampled / approved는 타임 샘플이어야 한다
  - [오답 · 함정: 샘플] 메타데이터는 타임 샘플을 가질 수 없으며, 샘플로 바꿔도 강제되지 않습니다.
- **C.** A record, not access control / 플래그는 기록일 뿐 접근 제어가 아니다 ✅
  - [정답] customData에 'approved: true'를 적는다고 실제 승인 절차나 접근 제어가 강제되지는 않습니다.
- **D.** approved should be layer metadata / approved는 레이어 메타데이터여야 한다
  - [오답 · 함정: 위치] 어디에 적든 메타데이터 값 자체가 권한을 강제하지 않습니다.

<details><summary>종합 해설</summary>

정답: C. customData는 권한을 강제하지 않습니다.  
  
왜 그런가요?  
customData는 사용자 정의 키-값 기록입니다. 'approved: true'를 적는다고 실제 승인 절차나 접근 제어가 강제되지는 않으므로, 별도의 권한 장치가 필요합니다.  
  
기억 팁: 메모는 자물쇠가 아니다.  
  
다시 볼 곳: 레슨 「메타데이터」 5단계 '프로젝트 고유 기록은 customData'

</details>

## D2 (180문항)

### Q-D2-079 · 2.1 · Beginner · 이해 · doc-verified

A trainee asks what 'composition' produces in OpenUSD. Which answer is correct?

> 교육생이 OpenUSD에서 '컴포지션'이 무엇을 만들어 내는지 묻습니다. 올바른 답은 무엇입니까?

- **A.** A render image of the scene / 장면을 렌더링한 이미지
  - [오답 · 함정: 렌더 결과] 렌더링은 Hydra와 렌더러의 일입니다. 컴포지션은 스테이지를 만듭니다.
- **B.** A single flattened copy of every file / 모든 파일을 평탄화한 사본 하나
  - [오답 · 함정: 평탄화] 컴포지션은 원본을 합쳐 보여 줄 뿐 사본 파일을 만드는 작업이 아닙니다.
- **C.** A zip package of the layers / 레이어들을 묶은 zip 패키지
  - [오답 · 함정: 패키지] 패키지는 .usdz 전달 형식입니다. 컴포지션의 결과가 아닙니다.
- **D.** One stage from opinions across layers / 레이어들을 합친 하나의 스테이지 ✅
  - [정답] 컴포지션은 여러 레이어에 흩어진 오피니언을 규칙에 따라 합쳐 하나의 스테이지를 만듭니다.

<details><summary>종합 해설</summary>

정답: D. 컴포지션의 결과는 하나의 스테이지입니다.  
  
왜 그런가요?  
컴포지션(composition)은 여러 레이어에 흩어진 오피니언을 규칙에 따라 합쳐 하나의 스테이지를 만듭니다. 합치는 방법 하나하나를 컴포지션 아크라고 부릅니다.  
  
기억 팁: 레고 원본은 그대로, 조립 결과는 하나.  
  
다시 볼 곳: 레슨 「컴포지션 메커니즘 개요」 1단계 '컴포지션이란'

</details>

### Q-D2-080 · 2.1 · Beginner · 기억 · doc-verified

What is the biggest advantage of composition named in the lesson?

> 레슨에서 말하는 컴포지션의 가장 큰 장점은 무엇입니까?

- **A.** Results change; sources stay intact / 원본을 고치지 않고 결과를 바꾼다 ✅
  - [정답] 원본 파일을 고치지 않고(비파괴) 결과를 바꿀 수 있다는 것이 컴포지션의 가장 큰 장점입니다.
- **B.** Making every file smaller on disk / 모든 파일을 디스크에서 더 작게 만든다
  - [오답 · 함정: 용량 절감] 용량 절감은 포맷 선택과 관련됩니다. 컴포지션의 핵심 장점이 아닙니다.
- **C.** Running physics inside the stage / 스테이지 안에서 물리를 실행한다
  - [오답 · 함정: 실행] USD는 물리를 실행하지 않습니다. 컴포지션은 오피니언을 합칩니다.
- **D.** Converting all layers to one format / 모든 레이어를 한 포맷으로 바꾼다
  - [오답 · 함정: 포맷 통일] 포맷은 컴포지션과 관계없습니다. 서로 다른 포맷도 함께 합쳐집니다.

<details><summary>종합 해설</summary>

정답: A. 가장 큰 장점은 비파괴 편집입니다.  
  
왜 그런가요?  
컴포지션은 OpenUSD의 핵심 기능이며, 원본 파일을 고치지 않고(비파괴) 결과를 바꿀 수 있다는 것이 가장 큰 장점입니다.  
  
기억 팁: non-destructive = 원본 보존.  
  
다시 볼 곳: 레슨 「컴포지션 메커니즘 개요」 1단계 '컴포지션이란'

</details>

### Q-D2-081 · 2.1 · Beginner · 이해 · doc-verified

Layout, lighting, and animation teams each write opinions about the same scene paths in their own files. Which arc stacks those files?

> 레이아웃, 조명, 애니메이션 팀이 같은 장면 경로에 대한 오피니언을 각자 파일에 씁니다. 이 파일들을 쌓는 아크는 무엇입니까?

- **A.** Specializes / 스페셜라이즈
  - [오답 · 함정: 기본값 제공] 스페셜라이즈는 덮어쓸 수 있는 기본값을 줍니다. 팀별 분업용이 아닙니다.
- **B.** Payload / 페이로드
  - [오답 · 함정: 로드 제어] 페이로드는 무거운 내용을 필요할 때만 불러오는 아크입니다. 팀별 레이어를 쌓지 않습니다.
- **C.** Variant set / 배리언트 세트
  - [오답 · 함정: 대안 선택] 배리언트 세트는 대안 중 하나를 고릅니다. 여러 팀의 레이어를 함께 쌓지 않습니다.
- **D.** Sublayer / 서브레이어 ✅
  - [정답] 서브레이어는 여러 레이어를 겹쳐 쌓으며, 부서별 작업을 나누는 데 적합합니다.

<details><summary>종합 해설</summary>

정답: D. 팀별 레이어 쌓기는 서브레이어입니다.  
  
왜 그런가요?  
서브레이어(Sublayer)는 여러 레이어를 '겹쳐 쌓습니다'. 각 레이어가 같은 경로에 대한 오피니언을 제공하고 위에 있는 레이어가 더 강하며, 부서별 작업을 나누는 데 적합합니다.  
  
기억 팁: 서브레이어 = 투명 필름 겹치기.  
  
다시 볼 곳: 레슨 「컴포지션 메커니즘 개요」 2단계 '서브레이어: 겹쳐 쌓기'

</details>

### Q-D2-082 · 2.1 · Beginner · 적용 · doc-verified

A factory cell needs the same conveyor asset at /Line/Conv_A and /Line/Conv_B. Which arc places it at both paths?

> 공장 셀에 같은 컨베이어 에셋이 /Line/Conv_A와 /Line/Conv_B에 필요합니다. 두 경로에 배치하는 아크는 무엇입니까?

- **A.** Sublayer / 서브레이어
  - [오답 · 함정: 서브레이어 배치] 서브레이어는 같은 경로에 오피니언을 겹칠 뿐, 한 에셋을 두 경로에 놓지 못합니다.
- **B.** Reference / 레퍼런스 ✅
  - [정답] 레퍼런스는 다른 파일의 프림을 지정한 위치로 가져오므로 같은 에셋을 여러 위치에 둘 수 있습니다.
- **C.** Inherits / 인헤릿
  - [오답 · 함정: 전파] 인헤릿은 클래스의 오피니언을 전파합니다. 에셋을 가져와 배치하지 않습니다.
- **D.** Relocates / 리로케이트
  - [오답 · 함정: 경로 이동] 리로케이트는 합성된 프림을 다른 경로로 옮겨 보이게 합니다. 복제 배치가 아닙니다.

<details><summary>종합 해설</summary>

정답: B. 여러 위치 배치는 레퍼런스입니다.  
  
왜 그런가요?  
레퍼런스(Reference)는 다른 파일(또는 같은 파일)의 프림을 지정한 위치로 가져옵니다. 같은 에셋을 /Cell/Robot_01, /Cell/Robot_02 처럼 여러 위치에 배치할 수 있습니다.  
  
기억 팁: 레퍼런스 = 같은 부품을 여러 자리에.  
  
다시 볼 곳: 레슨 「컴포지션 메커니즘 개요」 3단계 '레퍼런스와 페이로드: 가져오기'

</details>

### Q-D2-083 · 2.1 · Beginner · 기억 · doc-verified

How does a payload differ from a reference?

> 페이로드는 레퍼런스와 어떻게 다릅니까?

- **A.** It can be loaded or unloaded / 로드/언로드를 제어할 수 있다 ✅
  - [정답] 페이로드는 레퍼런스와 비슷하지만 로드/언로드를 제어할 수 있어, 무거운 지오메트리를 필요할 때만 불러옵니다.
- **B.** It always loads before references / 항상 레퍼런스보다 먼저 로드된다
  - [오답 · 함정: 로드 순서] 순서가 아니라 로드 여부를 제어할 수 있다는 점이 차이입니다.
- **C.** It can only point to .usdz files / .usdz 파일만 가리킬 수 있다
  - [오답 · 함정: 포맷 제한] 페이로드는 포맷 제한이 없습니다. 정답의 근거: 페이로드 = 로드 제어가 되는 레퍼런스입니다.
- **D.** It copies data into the root layer / 데이터를 루트 레이어로 복사한다
  - [오답 · 함정: 복사] 페이로드도 원본을 복사하지 않고 합성합니다. 정답의 근거: 페이로드 = 로드 제어가 되는 레퍼런스입니다.

<details><summary>종합 해설</summary>

정답: A. 페이로드 = 로드 제어가 되는 레퍼런스입니다.  
  
왜 그런가요?  
페이로드(Payload)는 레퍼런스와 비슷하지만 '로드/언로드'를 제어할 수 있어, 무거운 지오메트리를 필요할 때만 불러오는 데 씁니다.  
  
기억 팁: 페이로드 = 필요할 때 꺼내는 상자.  
  
다시 볼 곳: 레슨 「컴포지션 메커니즘 개요」 3단계 '레퍼런스와 페이로드: 가져오기'

</details>

### Q-D2-084 · 2.1 · Beginner · 이해 · doc-verified

What does the Relocates arc do?

> 리로케이트(Relocates) 아크는 무엇을 합니까?

- **A.** Reloads a layer from disk / 레이어를 디스크에서 다시 읽는다
  - [오답 · 함정: 다시 읽기] 다시 읽기(reload)와는 관계없습니다. 정답의 근거: 리로케이트는 프림 경로를 옮겨 보이게 합니다.
- **B.** Moves the source file on disk / 디스크의 원본 파일을 옮긴다
  - [오답 · 함정: 파일 이동] 리로케이트를 파일 이동 기능으로 오해하는 것은 흔한 실수입니다.
- **C.** Renames the layer's identifier / 레이어 식별자 이름을 바꾼다
  - [오답 · 함정: 이름 변경] 레이어 이름이 아니라 합성된 프림의 경로를 다룹니다.
- **D.** Shows a composed prim elsewhere / 프림을 다른 경로에 보이게 함 ✅
  - [정답] 리로케이트는 컴포지션된 프림의 경로를 다른 위치로 옮겨 보이게 합니다. 최신 USD에서 강도 순서에 추가되었습니다.

<details><summary>종합 해설</summary>

정답: D. 리로케이트는 프림 경로를 옮겨 보이게 합니다.  
  
왜 그런가요?  
리로케이트(Relocates)는 컴포지션된 프림의 경로를 다른 위치로 옮겨 보이게 합니다(최신 USD에서 강도 순서에 추가됨). 파일을 옮기는 기능이 아닙니다.  
  
기억 팁: relocate = 장면 안 주소 이전.  
  
다시 볼 곳: 레슨 「컴포지션 메커니즘 개요」 5단계 '인헤릿·스페셜라이즈·리로케이트'

</details>

### Q-D2-085 · 2.1 · Intermediate · 적용 · doc-verified

In a .usda file, how should a prim reference the defaultPrim of robot.usda in the same folder?

> .usda 파일에서 같은 폴더의 robot.usda의 defaultPrim을 프림이 레퍼런스하려면 어떻게 적어야 합니까?

- **A.** subLayers = [@./robot.usda@] on the prim / 프림에 subLayers = [@./robot.usda@]
  - [오답 · 함정: 서브레이어] 프림 전체를 subLayers로 넣는 것은 레퍼런스가 아닙니다.
- **B.** string references = "./robot.usda"
  - [오답 · 함정: 문자열 어트리뷰트] 레퍼런스는 문자열 어트리뷰트로 적지 않습니다.
- **C.** rel references = </robot.usda>
  - [오답 · 함정: 릴레이션십] 레퍼런스는 rel로 적지 않습니다. 메타데이터입니다.
- **D.** prepend references = @./robot.usda@ ✅
  - [정답] 메타데이터 괄호 안에 @...@로 파일 경로를 적고, 프림 경로를 생략하면 defaultPrim을 가져옵니다.

<details><summary>종합 해설</summary>

정답: D. 레퍼런스는 메타데이터에 @경로@로 적습니다.  
  
왜 그런가요?  
텍스트 파일(.usda)에서는 프림의 메타데이터 괄호 안에 prepend references = @./robot.usda@ 처럼 적습니다. 프림 경로를 붙이지 않으면 그 파일의 defaultPrim을 가져옵니다.  
  
기억 팁: @ 사이 = 파일 경로.  
  
다시 볼 곳: 레슨 「컴포지션 메커니즘 개요」 6단계 'USDA에서 레퍼런스를 적는 법'

</details>

### Q-D2-086 · 2.1 · Intermediate · 적용 · doc-verified

A layer has a /Library/Bolt prim. Another prim in the same file must reference it. How is that written?

> 레이어에 /Library/Bolt 프림이 있습니다. 같은 파일의 다른 프림이 이를 레퍼런스해야 합니다. 어떻게 적습니까?

- **A.** rel bolt = </Library/Bolt>
  - [오답 · 함정: 릴레이션십] rel은 대상을 가리킬 뿐 프림 내용을 합성하지 않습니다.
- **B.** references = @/Library/Bolt@
  - [오답 · 함정: 프림을 파일로] @...@ 사이는 파일 경로 자리입니다. 프림 경로를 넣지 않습니다.
- **C.** references = </Library/Bolt> ✅
  - [정답] 같은 파일 안의 프림을 가져올 때는 파일 경로 없이 프림 경로만 씁니다.
- **D.** string ref = "/Library/Bolt"
  - [오답 · 함정: 문자열] 문자열 어트리뷰트는 컴포지션에 쓰이지 않습니다. 정답의 근거: 같은 파일 레퍼런스는 </프림 경로>만 씁니다.

<details><summary>종합 해설</summary>

정답: C. 같은 파일 레퍼런스는 </프림 경로>만 씁니다.  
  
왜 그런가요?  
같은 파일 안의 프림을 가져올 때는 파일 경로 없이 </Library/Bolt>만 씁니다. 레퍼런스는 문자열 어트리뷰트나 rel(릴레이션십)로 적는 것이 아닙니다.  
  
기억 팁: 같은 집이면 주소에 동네 이름 생략.  
  
다시 볼 곳: 레슨 「컴포지션 메커니즘 개요」 6단계 'USDA에서 레퍼런스를 적는 법'

</details>

### Q-D2-087 · 2.1 · Intermediate · 분석 · doc-verified

A lead insists every requirement in a project must be solved with exactly one arc type. What is wrong with this view?

> 리드가 프로젝트의 모든 요구사항을 아크 종류 하나로만 풀어야 한다고 고집합니다. 이 관점의 문제는 무엇입니까?

- **A.** Arcs can be combined together / 아크는 함께 조합해 쓸 수 있다 ✅
  - [정답] 레퍼런스한 에셋 안에 페이로드와 배리언트 세트가 들어 있을 수 있듯, 아크는 조합해서 씁니다.
- **B.** Only sublayers are allowed per stage / 스테이지마다 서브레이어만 허용된다
  - [오답 · 함정: 서브레이어 만능] 모든 문제를 서브레이어로 풀려는 것도 흔한 실수입니다.
- **C.** Each file may hold only one arc / 파일마다 아크를 하나만 담을 수 있다
  - [오답 · 함정: 파일 제한] 한 파일 안에 여러 아크를 함께 쓸 수 있습니다. 정답의 근거: 아크는 조합할 수 있습니다.
- **D.** Nothing; mixing arcs causes errors / 문제없다. 아크를 섞으면 오류가 난다
  - [오답 · 함정: 혼합 오류] 아크를 섞어도 오류가 아닙니다. 정해진 강도 규칙으로 합쳐집니다.

<details><summary>종합 해설</summary>

정답: A. 아크는 조합할 수 있습니다.  
  
왜 그런가요?  
이 메커니즘들은 함께 쓸 수 있습니다. 예를 들어 레퍼런스한 로봇 에셋 내부에 페이로드(무거운 메시)와 배리언트 세트(그리퍼 종류)가 들어 있을 수 있습니다.  
  
기억 팁: 레고도 쌓기와 끼우기를 함께 쓴다.  
  
다시 볼 곳: 레슨 「컴포지션 메커니즘 개요」 7단계 '아크는 조합해서 쓴다'

</details>

### Q-D2-088 · 2.1 · Beginner · 이해 · doc-verified

A gripper asset offers 'suction' and 'twoFinger' options that users switch between. Which arc provides this?

> 그리퍼 에셋이 사용자가 바꿔 고를 수 있는 'suction'과 'twoFinger' 옵션을 제공합니다. 이것을 제공하는 아크는 무엇입니까?

- **A.** Payload arc / 페이로드 아크
  - [오답 · 함정: 로드 = 선택] 페이로드는 로드 여부를 제어합니다. 대안 중 하나를 고르지 않습니다.
- **B.** Variant set / 배리언트 세트 ✅
  - [정답] 배리언트 세트는 이름 붙은 대안 중 하나를 선택하게 하며, 선택만 바꾸면 같은 에셋이 다른 모습이 됩니다.
- **C.** Sublayer stack / 서브레이어 스택
  - [오답 · 함정: 겹치기 = 선택] 서브레이어는 레이어를 모두 겹칩니다. 하나만 고르지 않습니다.
- **D.** Inherits arc / 인헤릿 아크
  - [오답 · 함정: 전파 = 선택] 인헤릿은 클래스 오피니언을 전파합니다. 대안 선택 장치가 아닙니다.

<details><summary>종합 해설</summary>

정답: B. 대안 중 고르기는 배리언트 세트입니다.  
  
왜 그런가요?  
배리언트 세트(Variant Set)는 이름 붙은 대안(예: gripper = suction / twoFinger) 중 하나를 선택합니다.  
  
기억 팁: 배리언트 = 메뉴판에서 하나.  
  
다시 볼 곳: 레슨 「컴포지션 메커니즘 개요」 4단계 '배리언트 세트: 대안 중 고르기'

</details>

### Q-D2-089 · 2.1 · Intermediate · 적용 · doc-verified

Thirty robot prims must all receive a safety-yellow color from one edit, with each robot still able to override it. Which arc fits the 'one edit, many prims' part?

> 로봇 프림 30개가 모두 한 번의 수정으로 안전 노란색을 받아야 하고, 각 로봇은 여전히 덮어쓸 수 있어야 합니다. '한 번 수정, 여러 프림' 부분에 맞는 아크는 무엇입니까?

- **A.** A variant named yellow / yellow라는 배리언트
  - [오답 · 함정: 배리언트] 배리언트는 각 프림에서 선택해야 해 '한 번 수정'이 되지 않습니다.
- **B.** Thirty separate sublayers / 서브레이어 30개
  - [오답 · 함정: 레이어마다] 레이어를 30개 만들면 한 번에 수정하는 효과가 사라집니다.
- **C.** A payload per robot / 로봇마다 페이로드
  - [오답 · 함정: 로드 제어] 페이로드는 로드 제어용입니다. 색 전파와 관계없습니다.
- **D.** Inherits from a class prim / 클래스 프림에서 인헤릿 ✅
  - [정답] 인헤릿은 클래스 역할의 프림에 작성한 오피니언을 여러 프림에 한꺼번에 전파합니다.

<details><summary>종합 해설</summary>

정답: D. 한 번에 여러 프림에 전파는 인헤릿입니다.  
  
왜 그런가요?  
인헤릿(Inherits)과 스페셜라이즈(Specializes)는 클래스 역할의 프림에 작성한 오피니언을 여러 프림에 한꺼번에 전파합니다.  
  
기억 팁: 클래스 한 곳 = 전체 방송.  
  
다시 볼 곳: 레슨 「컴포지션 메커니즘 개요」 5단계 '인헤릿·스페셜라이즈·리로케이트'

</details>

### Q-D2-090 · 2.1 · Advanced · 분석 · 심화 · code-verified

A layout script places one robot asset at two cells using references. What does this code print?

> 레이아웃 스크립트가 레퍼런스로 로봇 에셋 하나를 두 셀에 배치합니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
arm_layer = Sdf.Layer.CreateAnonymous()
arm_stage = Usd.Stage.Open(arm_layer)
arm_stage.DefinePrim("/Arm").CreateAttribute("axes", Sdf.ValueTypeNames.Int).Set(6)
arm_stage.SetDefaultPrim(arm_stage.GetPrimAtPath("/Arm"))
plant = Usd.Stage.CreateInMemory()
for cell in ["/Plant/CellA/Robot", "/Plant/CellB/Robot"]:
    plant.DefinePrim(cell).GetReferences().AddReference(arm_layer.identifier)
print(*[plant.GetAttributeAtPath(c + ".axes").Get() for c in ["/Plant/CellA/Robot", "/Plant/CellB/Robot"]])
```

- **A.** None None
  - [오답 · 함정: 경로 불일치] 프림 경로 없이 레퍼런스했으므로 defaultPrim /Arm이 두 셀에 합성됩니다.
- **B.** 6 None
  - [오답 · 함정: 한 번만 배치] 레퍼런스는 여러 위치에 반복해서 쓸 수 있습니다. 두 번째 셀도 값을 가집니다.
- **C.** 6 6 ✅
  - [정답] 레퍼런스는 같은 에셋을 지정한 여러 위치로 가져오므로 두 셀 모두 원본의 axes 값 6을 보여 줍니다.
- **D.** 12 12
  - [오답 · 함정: 값 누적] 같은 에셋을 두 번 배치해도 값이 더해지지 않습니다.

<details><summary>종합 해설</summary>

정답: C. 레퍼런스로 같은 에셋을 여러 곳에 둡니다.  
  
왜 그런가요?  
레퍼런스는 다른 파일의 프림을 지정한 위치로 가져옵니다. 같은 로봇 에셋을 /Cell/Robot_01, /Cell/Robot_02 처럼 여러 위치에 배치할 수 있습니다.  
  
기억 팁: 부품 하나, 자리 둘.  
  
다시 볼 곳: 레슨 「컴포지션 메커니즘 개요」 3단계 '레퍼런스와 페이로드: 가져오기', 6단계 'USDA에서 레퍼런스를 적는 법'

</details>

### Q-D2-091 · 2.1 · Advanced · 분석 · doc-verified

A pipeline wants a robot asset that: is placed in many cells, lets users pick the gripper, and loads its dense mesh only on demand. Which statement about arcs is most accurate?

> 파이프라인이 다음 로봇 에셋을 원합니다. 여러 셀에 배치되고, 사용자가 그리퍼를 고르며, 촘촘한 메시는 필요할 때만 로드됩니다. 아크에 대한 가장 정확한 설명은 무엇입니까?

- **A.** Combine reference, variant, payload / 레퍼런스·배리언트·페이로드 조합 ✅
  - [정답] 세 요구사항마다 맞는 아크가 다르며, 레퍼런스한 에셋 안에 배리언트 세트와 페이로드를 함께 둘 수 있습니다.
- **B.** One sublayer stack handles all three / 서브레이어 스택 하나로 셋 다 해결
  - [오답 · 함정: 서브레이어 만능] 서브레이어는 여러 위치 배치, 대안 선택, 로드 제어를 제공하지 않습니다.
- **C.** Pick only one arc; they cannot mix / 아크 하나만 고른다. 섞을 수 없다
  - [오답 · 함정: 단일 아크] 아크는 조합할 수 있습니다. 하나만 고를 필요가 없습니다.
- **D.** Three copies of the file per gripper / 그리퍼마다 파일 복사본 세 개
  - [오답 · 함정: 파일 복사] 대안마다 파일을 복사하면 관리가 어렵습니다. 배리언트 세트가 알맞습니다.

<details><summary>종합 해설</summary>

정답: A. 요구사항마다 아크를 골라 조합합니다.  
  
왜 그런가요?  
이 메커니즘들은 함께 쓸 수 있습니다. 레퍼런스한 로봇 에셋 내부에 페이로드(무거운 메시)와 배리언트 세트(그리퍼 종류)가 들어 있을 수 있으며, 시험에서는 요구사항에 맞는 메커니즘을 고르는 능력이 중요합니다.  
  
기억 팁: 배치·선택·로드 = 세 공구.  
  
다시 볼 곳: 레슨 「컴포지션 메커니즘 개요」 3단계 '레퍼런스와 페이로드: 가져오기', 7단계 '아크는 조합해서 쓴다'

</details>

### Q-D2-092 · 2.1 · Beginner · 기억 · doc-verified

Which item is NOT a composition arc?

> 다음 중 컴포지션 아크가 아닌 것은 무엇입니까?

- **A.** Relocates / 리로케이트
  - [오답 · 함정: 아크 맞음] 리로케이트도 최신 USD 강도 순서에 추가된 컴포지션 아크입니다.
- **B.** Specializes / 스페셜라이즈
  - [오답 · 함정: 아크 맞음] 스페셜라이즈는 컴포지션 아크입니다. 덮어쓸 수 있는 기본값을 제공합니다.
- **C.** Payload / 페이로드
  - [오답 · 함정: 아크 맞음] 페이로드는 로드 제어가 가능한 레퍼런스로, 컴포지션 아크입니다.
- **D.** Flatten / 평탄화 ✅
  - [정답] 컴포지션 아크는 서브레이어, 레퍼런스, 페이로드, 배리언트, 인헤릿, 스페셜라이즈, 리로케이트입니다. 평탄화는 결과를 한 레이어로 굽는 작업입니다.

<details><summary>종합 해설</summary>

정답: D. 평탄화는 아크가 아닙니다.  
  
왜 그런가요?  
Composition arc는 다른 소스의 오피니언을 가져오는 연결(sublayer, reference, payload, variant, inherit, specialize, relocate)입니다.  
  
기억 팁: 아크 = 연결 방법, 평탄화 = 굽기.  
  
다시 볼 곳: 레슨 「컴포지션 메커니즘 개요」 핵심 용어

</details>

### Q-D2-093 · 2.1 · Beginner · 이해 · doc-verified

In a sublayer stack, which layer's opinion wins when two layers set the same attribute?

> 서브레이어 스택에서 두 레이어가 같은 어트리뷰트를 정하면 어느 레이어의 오피니언이 이깁니까?

- **A.** The larger file on disk / 디스크에서 더 큰 파일
  - [오답 · 함정: 파일 크기] 파일 크기는 강도와 관계없습니다. 정답의 근거: 서브레이어는 위쪽이 더 강합니다.
- **B.** The layer saved most recently / 가장 최근에 저장된 레이어
  - [오답 · 함정: 저장 시각] 저장 시각은 강도와 관계없습니다. 스택 위치가 정합니다.
- **C.** The higher (stronger) layer / 더 위쪽 레이어 ✅
  - [정답] 서브레이어는 레이어를 겹쳐 쌓으며 위에 있는 레이어가 더 강합니다. 서브레이어는 위쪽이 더 강합니다.
- **D.** The values are averaged / 값을 평균 낸다
  - [오답 · 함정: 평균] 오피니언은 평균 내지 않습니다. 더 강한 하나가 이깁니다.

<details><summary>종합 해설</summary>

정답: C. 서브레이어는 위쪽이 더 강합니다.  
  
왜 그런가요?  
서브레이어(Sublayer)는 여러 레이어를 '겹쳐 쌓습니다'. 각 레이어가 같은 경로에 대한 오피니언을 제공하고, 위에 있는 레이어가 더 강합니다.  
  
기억 팁: 위에 덮은 필름이 보인다.  
  
다시 볼 곳: 레슨 「컴포지션 메커니즘 개요」 2단계 '서브레이어: 겹쳐 쌓기'

</details>

### Q-D2-094 · 2.1 · Beginner · 기억 · doc-verified

In exam English, what does 'composition arc' mean?

> 시험 영어에서 'composition arc'는 무엇을 뜻합니까?

- **A.** A camera's field of view / 카메라 화각
  - [오답 · 함정: 카메라] 카메라 속성과 관계없습니다. 정답의 근거: composition arc = 합치는 방법입니다.
- **B.** A curved animation path / 곡선 애니메이션 경로
  - [오답 · 함정: 일상 의미] arc의 일상 뜻(호, 곡선)과 혼동한 것입니다. 정답의 근거: composition arc = 합치는 방법입니다.
- **C.** A way to combine layers, prims / 레이어·프림 합치는 방법 ✅
  - [정답] composition arc는 레이어와 프림을 합치는 방법, 즉 다른 소스의 오피니언을 가져오는 연결입니다.
- **D.** A list of saved file versions / 저장된 파일 버전 목록
  - [오답 · 함정: 버전] 버전 기록과 관계없습니다. 정답의 근거: composition arc = 합치는 방법입니다.

<details><summary>종합 해설</summary>

정답: C. composition arc = 합치는 방법입니다.  
  
왜 그런가요?  
composition arc는 컴포지션 아크(레이어와 프림을 합치는 방법)입니다. 합치는 방법 하나하나를 컴포지션 아크라고 부릅니다.  
  
기억 팁: arc = 연결 다리.  
  
다시 볼 곳: 레슨 「컴포지션 메커니즘 개요」 1단계 '컴포지션이란'

</details>

### Q-D2-095 · 2.1 · Beginner · 이해 · doc-verified

A shot's .usda says prepend references = @./crate.usda@ with no prim path after it. Which prim from crate.usda is brought in?

> 샷의 .usda에 뒤에 프림 경로 없이 prepend references = @./crate.usda@라고 적혀 있습니다. crate.usda의 어떤 프림을 가져옵니까?

- **A.** Every root prim in the file / 파일의 모든 루트 프림
  - [오답 · 함정: 전부] 레퍼런스는 프림 하나를 가져옵니다. 경로가 없으면 defaultPrim입니다.
- **B.** Its defaultPrim / 파일의 defaultPrim ✅
  - [정답] 프림 경로를 붙이지 않으면 그 파일의 defaultPrim을 가져옵니다.
- **C.** The first prim written in the file / 파일에 처음 적힌 프림
  - [오답 · 함정: 첫 프림] 작성 순서가 아니라 defaultPrim 메타데이터가 정합니다.
- **D.** A prim named Crate, by name match / 이름이 같은 Crate 프림
  - [오답 · 함정: 이름 일치] 파일 이름과 프림 이름을 맞춰 고르지 않습니다. 정답의 근거: 경로 없는 레퍼런스는 defaultPrim입니다.

<details><summary>종합 해설</summary>

정답: B. 경로 없는 레퍼런스는 defaultPrim입니다.  
  
왜 그런가요?  
@...@ 사이가 파일 경로이고, 뒤에 </Robot> 같은 프림 경로를 붙이지 않으면 그 파일의 defaultPrim을 가져옵니다.  
  
기억 팁: 주소만 주면 대표 출입문으로.  
  
다시 볼 곳: 레슨 「컴포지션 메커니즘 개요」 6단계 'USDA에서 레퍼런스를 적는 법'

</details>

### Q-D2-096 · 2.1 · Beginner · 적용 · doc-verified

A heavy scanned building should not load until a reviewer asks for it. Which arc should bring it into the scene?

> 무거운 스캔 건물은 리뷰어가 요청할 때까지 로드되지 않아야 합니다. 어떤 아크로 장면에 가져와야 합니까?

- **A.** Variant / 배리언트
  - [오답 · 함정: 대안] 배리언트는 대안 선택입니다. 로드 여부 제어가 목적이 아닙니다.
- **B.** Inherits / 인헤릿
  - [오답 · 함정: 전파] 인헤릿은 클래스 오피니언 전파용입니다. 로드 제어가 없습니다.
- **C.** Sublayer / 서브레이어
  - [오답 · 함정: 레이어 쌓기] 서브레이어는 스택에 넣는 순간 함께 합성됩니다. 로드를 미룰 수 없습니다.
- **D.** Payload / 페이로드 ✅
  - [정답] 페이로드는 로드/언로드를 제어할 수 있어 무거운 지오메트리를 필요할 때만 불러옵니다.

<details><summary>종합 해설</summary>

정답: D. 필요할 때만 로드는 페이로드입니다.  
  
왜 그런가요?  
페이로드(Payload)는 레퍼런스와 비슷하지만 '로드/언로드'를 제어할 수 있어, 무거운 지오메트리를 필요할 때만 불러오는 데 씁니다.  
  
기억 팁: 무거우면 페이로드.  
  
다시 볼 곳: 레슨 「컴포지션 메커니즘 개요」 3단계 '레퍼런스와 페이로드: 가져오기'

</details>

### Q-D2-097 · 2.1 · Intermediate · 적용 · doc-verified

A vendor's robot file is read-only, but the shot needs the robot painted blue. How does composition allow this?

> 공급사 로봇 파일은 읽기 전용인데 샷에서는 로봇을 파란색으로 칠해야 합니다. 컴포지션은 이것을 어떻게 가능하게 합니까?

- **A.** A stronger layer overrides the color / 더 강한 레이어가 색을 덮어쓴다 ✅
  - [정답] 원본을 고치지 않고 더 강한 오피니언으로 결과를 바꾸는 비파괴 편집이 컴포지션의 장점입니다.
- **B.** Edit the vendor file in place / 공급사 파일을 직접 고친다
  - [오답 · 함정: 원본 수정] 원본 파일은 읽기 전용이며, 컴포지션은 원본을 고치지 않고 결과를 바꿉니다.
- **C.** Convert the vendor file to .usdc / 공급사 파일을 .usdc로 바꾼다
  - [오답 · 함정: 포맷 변환] 포맷 변환은 색을 바꾸지 않습니다. 정답의 근거: 비파괴 편집은 더 강한 오피니언으로 합니다.
- **D.** Copy the file and repaint the copy / 파일을 복사해 사본을 칠한다
  - [오답 · 함정: 복사본] 복사본은 원본 업데이트를 받지 못합니다. 비파괴 편집이 아닙니다.

<details><summary>종합 해설</summary>

정답: A. 비파괴 편집은 더 강한 오피니언으로 합니다.  
  
왜 그런가요?  
원본 파일을 고치지 않고(비파괴) 결과를 바꿀 수 있다는 것이 가장 큰 장점입니다. Non-destructive editing은 원본을 수정하지 않고 더 강한 오피니언으로 결과를 바꾸는 방식입니다.  
  
기억 팁: 원본 위에 투명 필름.  
  
다시 볼 곳: 레슨 「컴포지션 메커니즘 개요」 1단계 '컴포지션이란', 핵심 용어

</details>

### Q-D2-098 · 2.1 · Intermediate · 분석 · doc-verified

A colleague says: 'Relocates will move robot.usd into the archive folder.' What is the correct correction?

> 동료가 '리로케이트가 robot.usd를 보관 폴더로 옮겨 줄 것'이라고 말합니다. 올바른 정정은 무엇입니까?

- **A.** Use a payload to move the file / 파일을 옮기려면 페이로드를 쓴다
  - [오답 · 함정: 페이로드] 페이로드는 로드 제어용입니다. 파일을 옮기지 않습니다.
- **B.** It works but only for .usda files / 되지만 .usda 파일만 가능하다
  - [오답 · 함정: 포맷 조건] 포맷과 관계없이 리로케이트는 파일을 옮기지 않습니다.
- **C.** It moves prim paths, not files / 파일이 아니라 프림 경로를 옮긴다 ✅
  - [정답] 리로케이트는 컴포지션된 프림의 경로를 다른 위치로 옮겨 보이게 합니다. 파일 이동 기능이 아닙니다.
- **D.** Relocates deletes the original file / 리로케이트는 원본 파일을 지운다
  - [오답 · 함정: 삭제] 리로케이트는 파일을 지우지도 옮기지도 않습니다. 정답의 근거: 리로케이트는 프림 경로를 다루는 아크입니다.

<details><summary>종합 해설</summary>

정답: C. 리로케이트는 프림 경로를 다루는 아크입니다.  
  
왜 그런가요?  
리로케이트(Relocates)는 컴포지션된 프림의 경로를 다른 위치로 옮겨 보이게 합니다. 리로케이트를 파일 이동 기능으로 오해하는 것은 흔한 실수입니다.  
  
기억 팁: 장면 속 주소 변경, 디스크는 그대로.  
  
다시 볼 곳: 레슨 「컴포지션 메커니즘 개요」 5단계 '인헤릿·스페셜라이즈·리로케이트'

</details>

### Q-D2-099 · 2.1 · Intermediate · 분석 · doc-verified

A team puts the whole robot asset into the shot's subLayers to place it at /Cell/Robot_02. The robot appears at its original root path instead. Why?

> 팀이 /Cell/Robot_02에 배치하려고 로봇 에셋 전체를 샷의 subLayers에 넣었습니다. 로봇이 대신 원래 루트 경로에 나타납니다. 이유는 무엇입니까?

- **A.** The asset must be a payload first / 에셋이 먼저 페이로드여야 한다
  - [오답 · 함정: 페이로드] 로드 제어와 경로 배치는 별개입니다. 핵심은 레퍼런스입니다.
- **B.** Sublayers keep paths; use references / 서브레이어는 경로 유지. 레퍼런스를 쓴다 ✅
  - [정답] 서브레이어는 같은 경로에 오피니언을 겹칠 뿐입니다. 지정한 위치로 가져오려면 레퍼런스를 씁니다.
- **C.** subLayers only accept .usdc / subLayers는 .usdc만 받는다
  - [오답 · 함정: 포맷] 포맷은 경로 배치와 관계없습니다. 정답의 근거: 다른 경로로 가져오려면 레퍼런스입니다.
- **D.** The asset needs a variant set / 에셋에 배리언트 세트가 필요하다
  - [오답 · 함정: 배리언트] 대안 선택은 배치 위치를 바꾸지 않습니다. 정답의 근거: 다른 경로로 가져오려면 레퍼런스입니다.

<details><summary>종합 해설</summary>

정답: B. 다른 경로로 가져오려면 레퍼런스입니다.  
  
왜 그런가요?  
서브레이어는 같은 경로에 대한 오피니언을 겹칩니다. 레퍼런스는 다른 파일의 프림을 지정한 위치로 가져오며, 프림 전체를 subLayers로 넣는 것은 레퍼런스가 아닙니다.  
  
기억 팁: 겹치기는 제자리, 가져오기는 새 자리.  
  
다시 볼 곳: 레슨 「컴포지션 메커니즘 개요」 3단계 '레퍼런스와 페이로드: 가져오기', 6단계 'USDA에서 레퍼런스를 적는 법'

</details>

### Q-D2-100 · 2.1 · Beginner · 이해 · doc-verified

Which pairing of arc and its job is correct?

> 아크와 그 역할을 올바르게 짝지은 것은 무엇입니까?

- **A.** Payload: load on demand / 페이로드: 필요할 때 로드 ✅
  - [정답] 페이로드는 로드/언로드를 제어해 필요할 때만 무거운 내용을 불러옵니다. 페이로드는 필요할 때 로드입니다.
- **B.** Sublayer: place at many paths / 서브레이어: 여러 경로에 배치
  - [오답 · 함정: 배치] 여러 경로 배치는 레퍼런스입니다. 서브레이어는 같은 경로를 겹칩니다.
- **C.** Variant: broadcast to all prims / 배리언트: 모든 프림에 전파
  - [오답 · 함정: 전파] 일괄 전파는 인헤릿입니다. 배리언트는 대안 선택입니다. 정답의 근거: 페이로드는 필요할 때 로드입니다.
- **D.** Reference: pick one alternative / 레퍼런스: 대안 하나 선택
  - [오답 · 함정: 선택] 대안 선택은 배리언트 세트입니다. 레퍼런스는 가져오기입니다.

<details><summary>종합 해설</summary>

정답: A. 페이로드는 필요할 때 로드입니다.  
  
왜 그런가요?  
서브레이어는 겹쳐 쌓기, 레퍼런스는 가져오기, 페이로드는 필요할 때만 로드, 배리언트 세트는 대안 중 고르기, 인헤릿은 한꺼번에 전파입니다.  
  
기억 팁: 쌓기·가져오기·꺼내기·고르기·전파.  
  
다시 볼 곳: 레슨 「컴포지션 메커니즘 개요」 3단계 '레퍼런스와 페이로드: 가져오기', 4단계 '배리언트 세트: 대안 중 고르기', 5단계 '인헤릿·스페셜라이즈·리로케이트'

</details>

### Q-D2-101 · 2.1 · Intermediate · 적용 · doc-verified

An asset library file defines /Library/Screw once. Several prims in the same file need that screw. What is the cleanest approach?

> 에셋 라이브러리 파일이 /Library/Screw를 한 번 정의합니다. 같은 파일의 여러 프림이 그 나사를 필요로 합니다. 가장 깔끔한 방법은 무엇입니까?

- **A.** Sublayer the file into itself / 파일을 자기 자신에 서브레이어한다
  - [오답 · 함정: 자기 서브레이어] 자기 자신을 서브레이어하는 것은 배치 방법이 아닙니다.
- **B.** Copy the screw prim into each place / 나사 프림을 자리마다 복사한다
  - [오답 · 함정: 복사] 복사하면 수정할 때 모든 사본을 고쳐야 합니다. 정답의 근거: 같은 파일 안 재사용은 내부 레퍼런스입니다.
- **C.** Reference </Library/Screw> internally / </Library/Screw> 레퍼런스 ✅
  - [정답] 레퍼런스는 같은 파일의 프림도 가져올 수 있으며, 이때는 파일 경로 없이 프림 경로만 씁니다.
- **D.** Point a rel at the screw from each / 각 프림에서 rel로 나사를 가리킨다
  - [오답 · 함정: 릴레이션십] rel은 가리키기만 하고 내용을 합성하지 않습니다.

<details><summary>종합 해설</summary>

정답: C. 같은 파일 안 재사용은 내부 레퍼런스입니다.  
  
왜 그런가요?  
레퍼런스는 다른 파일(또는 같은 파일)의 프림을 지정한 위치로 가져옵니다. 같은 파일 안의 프림을 가져올 때는 파일 경로 없이 </Library/Bolt>만 씁니다.  
  
기억 팁: 같은 집 창고에서 꺼내 쓰기.  
  
다시 볼 곳: 레슨 「컴포지션 메커니즘 개요」 3단계 '레퍼런스와 페이로드: 가져오기', 6단계 'USDA에서 레퍼런스를 적는 법'

</details>

### Q-D2-102 · 2.1 · Advanced · 분석 · 심화 · code-verified

A style class is inherited by two robots, and one edit is made on the class. What does this code print?

> 스타일 클래스를 로봇 두 대가 인헤릿하고, 클래스에서 한 번 수정합니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
fleet = Usd.Stage.CreateInMemory()
style = fleet.CreateClassPrim("/_RobotStyle")
paint = style.CreateAttribute("paint", Sdf.ValueTypeNames.String)
paint.Set("silver")
for name in ["/Fleet/R1", "/Fleet/R2"]:
    fleet.DefinePrim(name).GetInherits().AddInherit("/_RobotStyle")
paint.Set("red")
print(*[fleet.GetAttributeAtPath(n + ".paint").Get() for n in ["/Fleet/R1", "/Fleet/R2"]])
```

- **A.** red None
  - [오답 · 함정: 한 곳만 전파] 두 로봇 모두 클래스를 인헤릿하므로 둘 다 값을 받습니다.
- **B.** red red ✅
  - [정답] 인헤릿은 클래스 역할의 프림에 작성한 오피니언을 여러 프림에 한꺼번에 전파합니다.
- **C.** None None
  - [오답 · 함정: 클래스 무시] class 지정자 프림은 직접 보이지 않지만 그 오피니언은 인헤릿으로 전파됩니다.
- **D.** silver red
  - [오답 · 함정: 작성 순서] 클래스에서 값을 바꾼 마지막 상태가 두 로봇 모두에 전파됩니다.

<details><summary>종합 해설</summary>

정답: B. 클래스 한 번 수정이 모든 인헤릿 프림에 전파됩니다.  
  
왜 그런가요?  
인헤릿(Inherits)은 클래스 역할의 프림에 작성한 오피니언을 여러 프림에 한꺼번에 전파합니다. 그래서 한 번의 수정이 두 로봇 모두에 보입니다.  
  
기억 팁: 방송국 한 곳, 수신기 여럿.  
  
다시 볼 곳: 레슨 「컴포지션 메커니즘 개요」 5단계 '인헤릿·스페셜라이즈·리로케이트'

</details>

### Q-D2-103 · 2.1 · Advanced · 분석 · 심화 · code-verified

A shot root layer stacks a safety layer above a layout layer. What does this code print?

> 샷 루트 레이어가 안전 레이어를 레이아웃 레이어 위에 쌓습니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
safety = Sdf.Layer.CreateAnonymous()
layout = Sdf.Layer.CreateAnonymous()
shot = Usd.Stage.CreateInMemory()
shot.GetRootLayer().subLayerPaths = [safety.identifier, layout.identifier]
for layer, speed in [(layout, 2.0), (safety, 0.5)]:
    shot.SetEditTarget(Usd.EditTarget(layer))
    shot.OverridePrim("/Cell/Cart").CreateAttribute("maxSpeed", Sdf.ValueTypeNames.Double).Set(speed)
print(shot.GetAttributeAtPath("/Cell/Cart.maxSpeed").Get())
```

- **A.** 2.0
  - [오답 · 함정: 아래가 강함] 목록 뒤쪽 layout 레이어가 더 약합니다. 위쪽이 이깁니다.
- **B.** 0.5 ✅
  - [정답] subLayers 목록에서 앞에 있는 safety 레이어가 위쪽이라 더 강합니다. 그래서 그 값 0.5가 이깁니다.
- **C.** 1.25
  - [오답 · 함정: 평균] 오피니언은 평균 내지 않습니다. 정답의 근거: subLayers 목록 앞쪽이 더 강합니다.
- **D.** None
  - [오답 · 함정: 합성 실패] 두 레이어 모두 정상 합성됩니다. 값이 사라지지 않습니다.

<details><summary>종합 해설</summary>

정답: B. subLayers 목록 앞쪽이 더 강합니다.  
  
왜 그런가요?  
서브레이어는 여러 레이어를 겹쳐 쌓으며 위에 있는 레이어가 더 강합니다. subLayers 목록의 첫 번째가 가장 위입니다.  
  
기억 팁: 목록 첫 줄 = 맨 위 필름.  
  
다시 볼 곳: 레슨 「컴포지션 메커니즘 개요」 2단계 '서브레이어: 겹쳐 쌓기'

</details>

### Q-D2-104 · 2.1 · Advanced · 분석 · doc-verified

A tool vendor stores 'references' as a string attribute holding a file path on each prim, and wonders why nothing composes. What is the diagnosis?

> 툴 공급사가 각 프림에 파일 경로를 담은 문자열 어트리뷰트로 'references'를 저장하고, 왜 아무것도 합성되지 않는지 궁금해합니다. 진단은 무엇입니까?

- **A.** References are metadata, not attributes / 레퍼런스는 어트리뷰트가 아니라 메타데이터다 ✅
  - [정답] 레퍼런스는 프림 메타데이터에 @경로@로 적습니다. 문자열 어트리뷰트는 컴포지션 엔진이 읽지 않습니다.
- **B.** The path needs a .usdz extension / 경로에 .usdz 확장자가 필요하다
  - [오답 · 함정: 포맷] 확장자는 문제가 아닙니다. 적는 방식이 틀렸습니다. 정답의 근거: 레퍼런스는 메타데이터로 적어야 합성됩니다.
- **C.** String attributes compose only on load / 문자열 어트리뷰트는 로드할 때만 합성된다
  - [오답 · 함정: 로드 시 합성] 문자열 어트리뷰트는 어느 시점에도 아크가 되지 않습니다.
- **D.** It should be a rel to the file / 파일을 가리키는 rel이어야 한다
  - [오답 · 함정: 릴레이션십] 레퍼런스는 rel(릴레이션십)로 적는 것도 아닙니다.

<details><summary>종합 해설</summary>

정답: A. 레퍼런스는 메타데이터로 적어야 합성됩니다.  
  
왜 그런가요?  
텍스트 파일(.usda)에서는 프림의 메타데이터 괄호 안에 prepend references = @./robot.usda@ 처럼 적습니다. 레퍼런스는 문자열 어트리뷰트나 rel(릴레이션십)로 적는 것이 아닙니다.  
  
기억 팁: 메모장에 주소를 적는다고 택배가 오지 않는다.  
  
다시 볼 곳: 레슨 「컴포지션 메커니즘 개요」 6단계 'USDA에서 레퍼런스를 적는 법'

</details>

### Q-D2-105 · 2.2 · Beginner · 기억 · doc-verified

What does LIVRPS stand for, from strongest to weakest?

> LIVRPS는 강한 것부터 약한 것 순으로 무엇을 뜻합니까?

- **A.** Layers, Instances, Values, Relations, Paths, Schemas / 레이어, 인스턴스, 값, 릴레이션, 경로, 스키마
  - [오답 · 함정: 글자 끼워 맞추기] 머리글자를 다른 단어로 맞춘 것입니다. 아크 이름이 아닙니다.
- **B.** Local, Inherits, Variants, References, Payloads, Specializes / 로컬, 인헤릿, 배리언트, 레퍼런스, 페이로드, 스페셜라이즈 ✅
  - [정답] LIVRPS는 Local, Inherits, VariantSets, References, Payloads, Specializes이며 왼쪽이 강합니다.
- **C.** Local, Inherits, Variants, Payloads, References, Specializes / 로컬, 인헤릿, 배리언트, 페이로드, 레퍼런스, 스페셜라이즈
  - [오답 · 함정: R·P 순서 뒤바뀜] 레퍼런스가 페이로드보다 강합니다. R이 P 앞입니다.
- **D.** Specializes, Payloads, References, Variants, Inherits, Local / 스페셜라이즈, 페이로드, 레퍼런스, 배리언트, 인헤릿, 로컬
  - [오답 · 함정: 약한 순서] 이것은 약한 것부터 나열한 거꾸로 된 순서입니다. 정답의 근거: LIVRPS = Local, Inherits, Variants, References, Payloads, Specializes.

<details><summary>종합 해설</summary>

정답: B. LIVRPS = Local, Inherits, Variants, References, Payloads, Specializes.  
  
왜 그런가요?  
아크끼리 비교할 때는 강한 것부터 L 로컬, I 인헤릿, V 배리언트 세트, R 레퍼런스, P 페이로드, S 스페셜라이즈 순입니다.  
  
기억 팁: 리브르프스: 내가 쓴 것 → 회사 표준 → 고른 옵션 → 납품 원본 → 나중 짐 → 추천값.  
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 3단계 '두 번째 순서: 아크끼리 비교하는 LIVRPS'

</details>

### Q-D2-106 · 2.2 · Beginner · 이해 · doc-verified

Two layers set different values for the same attribute. What does the stage show?

> 두 레이어가 같은 어트리뷰트에 다른 값을 정했습니다. 스테이지에는 무엇이 보입니까?

- **A.** The average of both values / 두 값의 평균
  - [오답 · 함정: 평균] 충돌하는 값을 평균 내지 않습니다. 정답의 근거: 가장 강한 오피니언 하나가 최종 값입니다.
- **B.** The sum of both values / 두 값을 더한 합
  - [오답 · 함정: 합산] 값을 더하지 않습니다. 가장 강한 하나만 남습니다. 정답의 근거: 가장 강한 오피니언 하나가 최종 값입니다.
- **C.** Only the strongest opinion / 가장 강한 값만 ✅
  - [정답] 같은 값에 오피니언이 여러 개면 가장 강한 하나만 최종 값이 됩니다. 가장 강한 오피니언 하나가 최종 값입니다.
- **D.** Both values as a list / 두 값을 목록으로
  - [오답 · 함정: 목록] 어트리뷰트 값은 하나로 정해집니다. 목록으로 합쳐지지 않습니다.

<details><summary>종합 해설</summary>

정답: C. 가장 강한 오피니언 하나가 최종 값입니다.  
  
왜 그런가요?  
같은 값에 오피니언이 여러 개면 가장 강한 하나만 최종 값이 됩니다. 값을 더하거나 평균내지 않습니다.  
  
기억 팁: 결재는 최고 권한자 한 명.  
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 핵심 먼저: 3줄 요약

</details>

### Q-D2-107 · 2.2 · Beginner · 이해 · doc-verified

shot.usda has subLayers = [qa.usda, base.usda]. Both set the same value differently, and base.usda was saved last. Which wins?

> shot.usda에 subLayers = [qa.usda, base.usda]가 있습니다. 둘 다 같은 값을 다르게 정했고 base.usda가 마지막에 저장되었습니다. 어느 쪽이 이깁니까?

- **A.** Their average / 두 값의 평균
  - [오답 · 함정: 평균] 값을 평균 내지 않습니다. 정답의 근거: 앞쪽 서브레이어가 이깁니다.
- **B.** base.usda
  - [오답 · 함정: 최근 저장] 가장 최근에 저장한 파일이 이긴다는 것은 흔한 오해입니다.
- **C.** Neither; it errors / 둘 다 아님. 오류
  - [오답 · 함정: 충돌 오류] 충돌은 강도 규칙으로 풀립니다. 오류가 나지 않습니다.
- **D.** qa.usda ✅
  - [정답] subLayers 목록에서 위에 적힌 것이 이깁니다. 저장 시각은 강도와 무관합니다.

<details><summary>종합 해설</summary>

정답: D. 앞쪽 서브레이어가 이깁니다.  
  
왜 그런가요?  
레이어 스택에서는 세션 > 루트 > 앞쪽 서브레이어 > 뒤쪽 서브레이어 순으로 강합니다. 강도는 저장 시각이나 파일 이름과는 무관합니다.  
  
기억 팁: 목록 첫 줄이 이긴다.  
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 2단계 '첫 번째 순서: 레이어 스택 안에서', 핵심 먼저: 3줄 요약

</details>

### Q-D2-108 · 2.2 · Beginner · 기억 · doc-verified

Which layer in a layer stack is the strongest?

> 레이어 스택에서 가장 강한 레이어는 무엇입니까?

- **A.** The session layer / 세션 레이어 ✅
  - [정답] 레이어 스택의 강한 순서는 세션 > 루트 > 앞쪽 서브레이어 > 뒤쪽 서브레이어입니다.
- **B.** The root layer / 루트 레이어
  - [오답 · 함정: 루트 최강] 루트 레이어는 세션 레이어 바로 아래입니다. 정답의 근거: 세션 레이어가 가장 강합니다.
- **C.** The last sublayer / 마지막 서브레이어
  - [오답 · 함정: 뒤쪽 강함] 뒤쪽 서브레이어가 가장 약합니다. 정답의 근거: 세션 레이어가 가장 강합니다.
- **D.** The largest layer / 가장 큰 레이어
  - [오답 · 함정: 크기] 파일 크기는 강도와 관계없습니다. 정답의 근거: 세션 레이어가 가장 강합니다.

<details><summary>종합 해설</summary>

정답: A. 세션 레이어가 가장 강합니다.  
  
왜 그런가요?  
레이어 스택은 루트 레이어, 그 서브레이어들, 세션 레이어를 강한 순서로 묶은 목록입니다. 세션 > 루트 > 앞쪽 서브레이어 > 뒤쪽 서브레이어입니다.  
  
기억 팁: 세션이 꼭대기.  
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 핵심 먼저: 3줄 요약

</details>

### Q-D2-109 · 2.2 · Beginner · 이해 · doc-verified

A prim gets x = 1 from a reference and x = 2 from a payload. There is no local value. What is x?

> 어떤 프림이 레퍼런스에서 x = 1, 페이로드에서 x = 2를 받습니다. 로컬 값은 없습니다. x는 무엇입니까?

- **A.** 3
  - [오답 · 함정: 합산] 값을 더하지 않습니다. 정답의 근거: R이 P보다 강합니다.
- **B.** 2
  - [오답 · 함정: 늦게 로드] 페이로드는 나중에 로드되니 레퍼런스를 덮어쓴다는 생각은 틀립니다.
- **C.** 1 ✅
  - [정답] LIVRPS에서 R(레퍼런스)이 P(페이로드)보다 강하므로 1이 이깁니다.
- **D.** 1.5
  - [오답 · 함정: 평균] 값을 평균 내지 않습니다. 정답의 근거: R이 P보다 강합니다.

<details><summary>종합 해설</summary>

정답: C. R이 P보다 강합니다.  
  
왜 그런가요?  
레퍼런스와 페이로드가 모두 있고 로컬 값이 없다면 R이 P보다 강합니다. 로드 시점과 강도는 무관하며 R이 P보다 강합니다.  
  
기억 팁: 납품 원본이 나중 짐보다 강하다.  
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 3단계 '두 번째 순서: 아크끼리 비교하는 LIVRPS', 흔한 실수·로봇 예시

</details>

### Q-D2-110 · 2.2 · Beginner · 이해 · doc-verified

Which arc gives the weakest opinions, ones almost anything can override?

> 거의 모든 것이 덮어쓸 수 있는 가장 약한 오피니언을 주는 아크는 무엇입니까?

- **A.** Inherits arcs / 인헤릿 아크
  - [오답 · 함정: 인헤릿 약함] 인헤릿은 로컬 다음으로 강합니다. 가장 약하지 않습니다.
- **B.** Specializes / 스페셜라이즈 ✅
  - [정답] S 스페셜라이즈는 어디서든 덮어쓸 수 있는 기본값으로, LIVRPS의 가장 오른쪽입니다.
- **C.** Payload arcs / 페이로드 아크
  - [오답 · 함정: 늦은 로드 = 약함] 페이로드는 S보다 강합니다. 정답의 근거: 가장 약한 아크는 스페셜라이즈입니다.
- **D.** Variant sets / 배리언트 세트
  - [오답 · 함정: 옵션 = 약함] 배리언트는 R·P·S보다 강합니다. 정답의 근거: 가장 약한 아크는 스페셜라이즈입니다.

<details><summary>종합 해설</summary>

정답: B. 가장 약한 아크는 스페셜라이즈입니다.  
  
왜 그런가요?  
S 스페셜라이즈(Specializes)는 어디서든 덮어쓸 수 있는 기본값, 즉 가장 약한 추천값입니다.  
  
기억 팁: S = 마지막 순번.  
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 3단계 '두 번째 순서: 아크끼리 비교하는 LIVRPS'

</details>

### Q-D2-111 · 2.2 · Intermediate · 분석 · doc-verified

A robot asset is referenced with maxSpeed = 1.5, and the selected variant 'safe' sets 0.25. No local value exists. What is the result?

> 로봇 에셋이 maxSpeed = 1.5로 레퍼런스되고, 선택된 배리언트 'safe'가 0.25를 정합니다. 로컬 값은 없습니다. 결과는 무엇입니까?

- **A.** 1.75
  - [오답 · 함정: 합산] 값을 더하지 않습니다. 정답의 근거: V가 R보다 강합니다.
- **B.** 1.5
  - [오답 · 함정: 레퍼런스 우선] 레퍼런스는 배리언트보다 약합니다. 정답의 근거: V가 R보다 강합니다.
- **C.** 0.875
  - [오답 · 함정: 평균] 값을 평균 내지 않습니다. 정답의 근거: V가 R보다 강합니다.
- **D.** 0.25 ✅
  - [정답] V(배리언트)가 R(레퍼런스)보다 강하므로 선택된 배리언트의 0.25가 이깁니다.

<details><summary>종합 해설</summary>

정답: D. V가 R보다 강합니다.  
  
왜 그런가요?  
예) 레퍼런스한 에셋은 1.5, 선택된 배리언트 'safe'는 0.25, 로컬 값은 없음 → V가 R보다 강하므로 0.25입니다.  
  
기억 팁: 고른 옵션이 납품 원본보다 강하다.  
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 3단계 '두 번째 순서: 아크끼리 비교하는 LIVRPS', 4단계 '문제를 푸는 3단계 절차'

</details>

### Q-D2-112 · 2.2 · Intermediate · 분석 · doc-verified

A prim inherits color = gray from a class and its selected variant gives color = green. No local value exists. Which color wins and why?

> 프림이 클래스에서 color = gray를 인헤릿하고 선택된 배리언트는 color = green을 정합니다. 로컬 값은 없습니다. 어느 색이 왜 이깁니까?

- **A.** gray; Inherits beats Variants / gray. 인헤릿이 배리언트보다 강하다 ✅
  - [정답] LIVRPS에서 I가 V보다 앞에 있으므로 인헤릿의 gray가 이깁니다.
- **B.** green; variants are on the prim / green. 배리언트가 프림에 붙어 있다
  - [오답 · 함정: 직접 붙음] 배리언트가 프림에 직접 붙어 있으니 가장 강하다는 생각은 오해입니다.
- **C.** green; it was chosen most recently / green. 가장 최근에 골랐다
  - [오답 · 함정: 최근 선택] 선택 시점은 강도와 무관합니다. 정답의 근거: I가 V보다 강합니다.
- **D.** gray-green; values blend / 회녹색. 값이 섞인다
  - [오답 · 함정: 혼합] 오피니언은 섞이지 않습니다. 정답의 근거: I가 V보다 강합니다.

<details><summary>종합 해설</summary>

정답: A. I가 V보다 강합니다.  
  
왜 그런가요?  
로컬과 인헤릿이 배리언트보다 강합니다. LIVRPS 순서상 I(인헤릿)이 V(배리언트 세트)보다 앞입니다.  
  
기억 팁: 회사 표준이 고른 옵션보다 강하다.  
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 3단계 '두 번째 순서: 아크끼리 비교하는 LIVRPS', 흔한 실수·로봇 예시

</details>

### Q-D2-113 · 2.2 · Intermediate · 적용 · doc-verified

A shot layer authors maxSpeed = 0.3 directly on /Cell/Robot, which also gets 1.5 from a reference and 0.5 from a variant. What is maxSpeed?

> 샷 레이어가 /Cell/Robot에 maxSpeed = 0.3을 직접 작성했고, 이 프림은 레퍼런스에서 1.5, 배리언트에서 0.5도 받습니다. maxSpeed는 무엇입니까?

- **A.** 0.77
  - [오답 · 함정: 평균] 세 값을 평균 내지 않습니다. 정답의 근거: 로컬이 모든 아크보다 강합니다.
- **B.** 0.5
  - [오답 · 함정: 배리언트 우선] 배리언트는 로컬보다 약합니다. 정답의 근거: 로컬이 모든 아크보다 강합니다.
- **C.** 1.5
  - [오답 · 함정: 원본 우선] 레퍼런스 원본은 로컬과 배리언트보다 약합니다. 정답의 근거: 로컬이 모든 아크보다 강합니다.
- **D.** 0.3 ✅
  - [정답] 지금 레이어 스택에 직접 적은 로컬 오피니언은 아크로 가져온 어떤 값보다 강합니다.

<details><summary>종합 해설</summary>

정답: D. 로컬이 모든 아크보다 강합니다.  
  
왜 그런가요?  
L 로컬(Local)은 지금 레이어 스택에 직접 적은 값이며, 아크로 가져온 어떤 값보다 강합니다.  
  
기억 팁: 내가 직접 적은 것이 최우선.  
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 3단계 '두 번째 순서: 아크끼리 비교하는 LIVRPS', 핵심 용어

</details>

### Q-D2-114 · 2.2 · Beginner · 이해 · doc-verified

What changes when LIVRPS is written as LIVERPS?

> LIVRPS를 LIVERPS로 쓰면 무엇이 달라집니까?

- **A.** Every arc's order is reversed / 모든 아크 순서가 거꾸로 된다
  - [오답 · 함정: 순서 반전] 다른 아크의 순서는 그대로이고 E 하나만 추가됩니다.
- **B.** Relocates (E) sits between V and R / E(리로케이트)가 V와 R 사이에 ✅
  - [정답] 최신 OpenUSD는 V와 R 사이에 리로케이트(Relocates, E)를 넣어 LIVERPS라고도 씁니다.
- **C.** E means Edit target, strongest of all / E는 편집 대상이며 가장 강하다
  - [오답 · 함정: 편집 대상] E는 리로케이트입니다. 편집 대상과 관계없습니다. 정답의 근거: LIVERPS는 V와 R 사이에 E를 넣은 표기입니다.
- **D.** Payloads move ahead of references / 페이로드가 레퍼런스보다 앞선다
  - [오답 · 함정: R·P 반전] R이 P보다 강하다는 점은 바뀌지 않습니다. 정답의 근거: LIVERPS는 V와 R 사이에 E를 넣은 표기입니다.

<details><summary>종합 해설</summary>

정답: B. LIVERPS는 V와 R 사이에 E를 넣은 표기입니다.  
  
왜 그런가요?  
최신 OpenUSD는 V와 R 사이에 리로케이트(Relocates, E)를 넣어 LIVERPS라고도 씁니다. 시험에서는 두 표기가 모두 보일 수 있습니다.  
  
기억 팁: E = rElocates, V 다음.  
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 참고: LIVERPS

</details>

### Q-D2-115 · 2.2 · Intermediate · 적용 · doc-verified

A developer wants to list, strongest first, every place that contributed an opinion to /Bot.speed. Which call does this?

> 개발자가 /Bot.speed에 오피니언을 준 모든 위치를 강한 순서대로 나열하려 합니다. 어떤 호출을 씁니까?

- **A.** stage.GetLayerStack()
  - [오답 · 함정: 레이어 목록] 스테이지의 레이어 목록일 뿐 그 어트리뷰트에 값을 준 곳만 고르지 않습니다.
- **B.** attr.GetTimeSamples()
  - [오답 · 함정: 타임 샘플] 타임 샘플 시간 목록입니다. 오피니언 출처가 아닙니다.
- **C.** attr.GetPropertyStack() ✅
  - [정답] attr.GetPropertyStack()은 그 어트리뷰트에 오피니언을 준 위치를 강한 순서대로 돌려줍니다.
- **D.** attr.GetTypeName()
  - [오답 · 함정: 타입] 어트리뷰트의 값 타입입니다. 강도와 관계없습니다. 정답의 근거: 오피니언 출처는 GetPropertyStack()으로 봅니다.

<details><summary>종합 해설</summary>

정답: C. 오피니언 출처는 GetPropertyStack()으로 봅니다.  
  
왜 그런가요?  
Python에서 attr.GetPropertyStack()을 호출하면 그 어트리뷰트에 오피니언을 준 위치가 강한 순서대로 나옵니다. usdview에서도 프로퍼티를 선택해 확인할 수 있습니다.  
  
기억 팁: Property stack = 결재 라인 명단.  
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 6단계 '실제로 확인하는 방법'

</details>

### Q-D2-116 · 2.2 · Advanced · 분석 · 심화 · code-verified

A cart asset is brought in by both a reference and a payload, each with a different speed. What does this code print?

> 카트 에셋이 레퍼런스와 페이로드로 함께 들어오고 각각 속도가 다릅니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
def cart_layer(speed):
    layer = Sdf.Layer.CreateAnonymous()
    st = Usd.Stage.Open(layer)
    st.DefinePrim("/Cart").CreateAttribute("speed", Sdf.ValueTypeNames.Double).Set(speed)
    st.SetDefaultPrim(st.GetPrimAtPath("/Cart"))
    return layer
by_ref, by_payload = cart_layer(1.0), cart_layer(4.0)
yard = Usd.Stage.CreateInMemory()
cart = yard.DefinePrim("/Yard/Cart")
cart.GetPayloads().AddPayload(by_payload.identifier)
cart.GetReferences().AddReference(by_ref.identifier)
print(cart.GetAttribute("speed").Get())
```

- **A.** 2.5
  - [오답 · 함정: 평균] 값을 평균 내지 않습니다. 정답의 근거: R이 P보다 강합니다.
- **B.** 4.0
  - [오답 · 함정: 페이로드 우선] 페이로드가 나중에 로드되어도 레퍼런스보다 약합니다.
- **C.** 1.0 ✅
  - [정답] 로컬 값이 없을 때 R(레퍼런스)이 P(페이로드)보다 강하므로 레퍼런스의 1.0이 이깁니다.
- **D.** 5.0
  - [오답 · 함정: 합산] 값을 더하지 않습니다. 정답의 근거: R이 P보다 강합니다.

<details><summary>종합 해설</summary>

정답: C. R이 P보다 강합니다.  
  
왜 그런가요?  
로드 시점과 강도는 무관하며 R이 P보다 강합니다. 로컬 값이 없으므로 레퍼런스의 값이 최종 값이 됩니다.  
  
기억 팁: 납품 원본 > 나중 짐.  
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 3단계 '두 번째 순서: 아크끼리 비교하는 LIVRPS', 흔한 실수·로봇 예시

</details>

### Q-D2-117 · 2.2 · Advanced · 분석 · doc-verified

An asset file sets color = blue and its own sublayer detail.usda sets color = red. A shot references the asset with no local color. Which color appears, and why?

> 에셋 파일이 color = blue를 정하고, 그 에셋의 서브레이어 detail.usda는 color = red를 정합니다. 샷은 로컬 색 없이 에셋을 레퍼런스합니다. 어떤 색이 왜 보입니까?

- **A.** purple; nested values blend / 보라. 중첩 값이 섞인다
  - [오답 · 함정: 혼합] 오피니언은 섞이지 않습니다. 정답의 근거: 안쪽에서 승자를 정한 뒤 바깥에서는 R 한 칸입니다.
- **B.** red; sublayers are stronger inside / red. 안쪽 서브레이어가 더 강하다
  - [오답 · 함정: 서브레이어 우선] 레이어 스택에서는 포함하는 레이어가 그 서브레이어보다 강합니다.
- **C.** red; the deepest file wins / red. 가장 깊은 파일이 이긴다
  - [오답 · 함정: 깊이] 깊이로 이기지 않습니다. 안쪽부터 강도 규칙으로 판단합니다.
- **D.** blue; resolved inside, then one R / blue. 안에서 먼저 정해진다 ✅
  - [정답] 에셋 안에서 포함하는 쪽(asset.usda)이 서브레이어보다 강해 blue가 이기고, 바깥에서는 그 결과 전체가 R 한 칸입니다.

<details><summary>종합 해설</summary>

정답: D. 안쪽에서 승자를 정한 뒤 바깥에서는 R 한 칸입니다.  
  
왜 그런가요?  
레퍼런스로 가져온 에셋 안에도 자기만의 레이어 스택과 아크가 있습니다. 에셋 안에서 먼저 승자를 정하고, 바깥에서 보면 그 에셋 전체가 'R' 한 칸이 됩니다.  
  
기억 팁: 포장 안에서 먼저 결재, 밖에선 한 상자.  
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 5단계 '고급: 아크 안에 또 아크가 있을 때'

</details>

### Q-D2-118 · 2.2 · Beginner · 이해 · doc-verified

What decides an opinion's strength in OpenUSD?

> OpenUSD에서 오피니언의 강도를 정하는 것은 무엇입니까?

- **A.** The alphabetical order of file names / 파일 이름의 알파벳 순서
  - [오답 · 함정: 파일 이름] 파일 이름은 강도와 관계없습니다. 정답의 근거: 강도는 연결 구조로 정해집니다.
- **B.** When its file was last saved / 그 파일을 마지막으로 저장한 시각
  - [오답 · 함정: 저장 시각] 강도는 구조로 정해지며 저장 시각과 무관합니다. 정답의 근거: 강도는 연결 구조로 정해집니다.
- **C.** Where and how it is connected / 어디에, 어떤 방식으로 연결되었는가 ✅
  - [정답] 강도는 '어디에, 어떤 방식으로 연결되었는가'로 정해지며 저장 시각이나 파일 이름과는 무관합니다.
- **D.** Which value is numerically larger / 숫자로 더 큰 값
  - [오답 · 함정: 값 크기] 값의 크기로 이기는 것이 아닙니다. 정답의 근거: 강도는 연결 구조로 정해집니다.

<details><summary>종합 해설</summary>

정답: C. 강도는 연결 구조로 정해집니다.  
  
왜 그런가요?  
강도는 '어디에, 어떤 방식으로 연결되었는가'로 정해집니다. 저장 시각이나 파일 이름과는 무관합니다.  
  
기억 팁: 권한은 직책으로 미리 정해진다.  
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 핵심 먼저: 3줄 요약

</details>

### Q-D2-119 · 2.2 · Beginner · 이해 · doc-verified

A root layer shot.usda and its sublayer layout.usda both set the same attribute. Which is stronger?

> 루트 레이어 shot.usda와 그 서브레이어 layout.usda가 같은 어트리뷰트를 정합니다. 어느 쪽이 강합니까?

- **A.** shot.usda, the root / 루트인 shot.usda ✅
  - [정답] 레이어 스택에서 루트 레이어는 그 서브레이어들보다 강합니다. 루트가 서브레이어보다 강합니다.
- **B.** layout.usda, the sublayer / 서브레이어인 layout.usda
  - [오답 · 함정: 서브레이어 우선] 서브레이어는 포함하는 루트보다 약합니다. 정답의 근거: 루트가 서브레이어보다 강합니다.
- **C.** Whichever is bigger / 더 큰 파일 쪽
  - [오답 · 함정: 파일 크기] 파일 크기는 강도와 관계없습니다. 정답의 근거: 루트가 서브레이어보다 강합니다.
- **D.** They tie and both show / 동률이라 둘 다 보인다
  - [오답 · 함정: 동률] 값은 하나로 정해집니다. 동률이 없습니다. 정답의 근거: 루트가 서브레이어보다 강합니다.

<details><summary>종합 해설</summary>

정답: A. 루트가 서브레이어보다 강합니다.  
  
왜 그런가요?  
레이어 스택의 강한 순서는 세션 > 루트 > 앞쪽 서브레이어 > 뒤쪽 서브레이어입니다.  
  
기억 팁: 루트 = 서브레이어의 상사.  
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 핵심 먼저: 3줄 요약

</details>

### Q-D2-120 · 2.2 · Beginner · 기억 · doc-verified

In exam English, what is a 'local opinion'?

> 시험 영어에서 'local opinion'은 무엇입니까?

- **A.** One stored on the local hard disk / 로컬 하드디스크에 저장된 오피니언
  - [오답 · 함정: 로컬 디스크] 저장 위치(디스크)와 관계없습니다. 레이어 스택에 직접 적었는지가 기준입니다.
- **B.** One written in the current stack / 현재 스택에 직접 적은 값 ✅
  - [정답] local opinion은 지금 보고 있는 레이어 스택에 직접 적은 오피니언이며, 아크로 가져온 어떤 값보다 강합니다.
- **C.** One that only affects child prims / 자식 프림에만 영향을 주는 오피니언
  - [오답 · 함정: 자식 전용] 자식에만 영향을 준다는 뜻이 아닙니다. 정답의 근거: local opinion = 현재 레이어 스택에 직접 적은 오피니언입니다.
- **D.** The weakest opinion on a prim / 프림에서 가장 약한 오피니언
  - [오답 · 함정: 가장 약함] 로컬은 가장 강한 쪽입니다. 정답의 근거: local opinion = 현재 레이어 스택에 직접 적은 오피니언입니다.

<details><summary>종합 해설</summary>

정답: B. local opinion = 현재 레이어 스택에 직접 적은 오피니언입니다.  
  
왜 그런가요?  
Local opinion은 지금 보고 있는 레이어 스택에 직접 적은 오피니언입니다. 아크로 가져온 어떤 값보다 강합니다.  
  
기억 팁: local = 여기 직접.  
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 핵심 용어

</details>

### Q-D2-121 · 2.2 · Beginner · 적용 · doc-verified

A viewer user toggles a light off in the session layer, while the root layer has it on. What does the stage show?

> 뷰어 사용자가 세션 레이어에서 조명을 껐고 루트 레이어에서는 켜져 있습니다. 스테이지에는 무엇이 보입니까?

- **A.** It flickers between both values / 두 값 사이에서 깜빡인다
  - [오답 · 함정: 번갈아] 값은 하나로 정해집니다. 정답의 근거: 세션 레이어가 루트보다 강합니다.
- **B.** On; the root layer is strongest / 켜짐. 루트 레이어가 가장 강하다
  - [오답 · 함정: 루트 최강] 루트는 세션 다음입니다. 정답의 근거: 세션 레이어가 루트보다 강합니다.
- **C.** On; session edits apply only on save / 켜짐. 세션 편집은 저장해야 적용
  - [오답 · 함정: 저장 필요] 세션 레이어 편집은 저장하지 않아도 스테이지에 바로 반영됩니다.
- **D.** Off; the session layer is strongest / 꺼짐. 세션 레이어가 가장 강하다 ✅
  - [정답] 세션 레이어는 레이어 스택에서 가장 강하므로 루트 레이어의 값을 이깁니다.

<details><summary>종합 해설</summary>

정답: D. 세션 레이어가 루트보다 강합니다.  
  
왜 그런가요?  
레이어 스택의 강한 순서는 세션 > 루트 > 앞쪽 서브레이어 > 뒤쪽 서브레이어입니다.  
  
기억 팁: 세션 = 맨 위 임시 필름.  
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 핵심 먼저: 3줄 요약

</details>

### Q-D2-122 · 2.2 · Beginner · 이해 · doc-verified

A class prim's inherited value and a vendor reference's value disagree on a prim with no local opinion. Which arc's opinion is stronger?

> 로컬 오피니언이 없는 프림에서 클래스 프림의 인헤릿 값과 공급사 레퍼런스 값이 다릅니다. 어느 아크의 오피니언이 더 강합니까?

- **A.** Inherits / 인헤릿 ✅
  - [정답] LIVRPS에서 I(인헤릿)는 R(레퍼런스)보다 앞에 있어 더 강합니다.
- **B.** References / 레퍼런스
  - [오답 · 함정: 가져온 원본 우선] 레퍼런스는 L·I·V 다음입니다. 정답의 근거: I가 R보다 강합니다.
- **C.** They are equal / 같다
  - [오답 · 함정: 동급] 아크마다 강도 순위가 정해져 있습니다. 정답의 근거: I가 R보다 강합니다.
- **D.** Depends on file size / 파일 크기에 따라
  - [오답 · 함정: 크기] 파일 크기는 강도와 관계없습니다. 정답의 근거: I가 R보다 강합니다.

<details><summary>종합 해설</summary>

정답: A. I가 R보다 강합니다.  
  
왜 그런가요?  
아크끼리 비교할 때는 L 로컬, I 인헤릿, V 배리언트 세트, R 레퍼런스, P 페이로드, S 스페셜라이즈 순입니다.  
  
기억 팁: 회사 표준 > 납품 원본.  
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 3단계 '두 번째 순서: 아크끼리 비교하는 LIVRPS'

</details>

### Q-D2-123 · 2.2 · Intermediate · 적용 · doc-verified

You are solving a strength question with several opinions. What is the correct first step of the three-step procedure?

> 여러 오피니언이 있는 강도 문제를 풉니다. 3단계 절차의 올바른 첫 단계는 무엇입니까?

- **A.** Find all opinions on that property / 그 프로퍼티 오피니언 전부 찾기 ✅
  - [정답] ① 같은 프림, 같은 프로퍼티에 대한 오피니언을 모두 찾고 ② 각각 들어온 방식을 적은 뒤 ③ 가장 강한 하나를 고릅니다.
- **B.** Average the candidate values / 후보로 찾은 값들을 평균 내기
  - [오답 · 함정: 평균] 값을 합치거나 평균내지 않습니다. 정답의 근거: 먼저 같은 프로퍼티의 오피니언을 모두 찾습니다.
- **C.** Pick the most recently saved file / 가장 최근 저장 파일 고르기
  - [오답 · 함정: 저장 시각] 저장 시각은 강도와 무관합니다. 정답의 근거: 먼저 같은 프로퍼티의 오피니언을 모두 찾습니다.
- **D.** Pick the numerically largest value / 숫자로 가장 큰 값 고르기
  - [오답 · 함정: 값 크기] 값 크기로 고르지 않습니다. 정답의 근거: 먼저 같은 프로퍼티의 오피니언을 모두 찾습니다.

<details><summary>종합 해설</summary>

정답: A. 먼저 같은 프로퍼티의 오피니언을 모두 찾습니다.  
  
왜 그런가요?  
① 같은 프림, 같은 프로퍼티에 대한 오피니언을 모두 찾습니다. ② 각 오피니언 옆에 어떻게 들어왔는지 적습니다. ③ 가장 강한 하나를 고릅니다.  
  
기억 팁: 찾고 → 꼬리표 → 최강 하나.  
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 4단계 '문제를 푸는 3단계 절차'

</details>

### Q-D2-124 · 2.2 · Intermediate · 분석 · doc-verified

A motor prim specializes a base class (torque = 10) and also references a vendor asset (torque = 30). No local value exists. What is torque?

> 모터 프림이 베이스 클래스(torque = 10)를 스페셜라이즈하고 공급사 에셋(torque = 30)도 레퍼런스합니다. 로컬 값은 없습니다. torque는 무엇입니까?

- **A.** 20
  - [오답 · 함정: 평균] 값을 평균 내지 않습니다. 정답의 근거: S는 가장 약해 R에 집니다.
- **B.** 10
  - [오답 · 함정: 클래스 우선] 스페셜라이즈를 인헤릿처럼 강하다고 착각한 것입니다. S는 가장 약합니다.
- **C.** 30 ✅
  - [정답] 스페셜라이즈는 가장 약한 아크라 레퍼런스의 30이 이깁니다. S는 가장 약해 R에 집니다.
- **D.** 40
  - [오답 · 함정: 합산] 값을 더하지 않습니다. 정답의 근거: S는 가장 약해 R에 집니다.

<details><summary>종합 해설</summary>

정답: C. S는 가장 약해 R에 집니다.  
  
왜 그런가요?  
S 스페셜라이즈(Specializes)는 어디서든 덮어쓸 수 있는 기본값으로 LIVRPS에서 가장 약합니다. 그래서 레퍼런스 값이 이깁니다.  
  
기억 팁: 추천값은 누구에게나 진다.  
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 3단계 '두 번째 순서: 아크끼리 비교하는 LIVRPS'

</details>

### Q-D2-125 · 2.2 · Intermediate · 분석 · doc-verified

A team believes 'payloads load later, so a payload's values overwrite the reference's'. Which statement corrects them?

> 팀이 '페이로드는 나중에 로드되니 페이로드 값이 레퍼런스 값을 덮어쓴다'고 믿습니다. 이를 바로잡는 설명은 무엇입니까?

- **A.** Payloads and references always merge / 페이로드와 레퍼런스는 항상 합쳐진다
  - [오답 · 함정: 병합] 같은 값의 오피니언은 합쳐지지 않고 하나만 이깁니다. 정답의 근거: 로드 시점과 강도는 무관합니다.
- **B.** Correct, but only for .usdc payloads / 맞다. 단 .usdc 페이로드만
  - [오답 · 함정: 포맷 조건] 포맷과 관계없이 R이 P보다 강합니다. 정답의 근거: 로드 시점과 강도는 무관합니다.
- **C.** Correct; the last loaded data wins / 맞다. 마지막에 로드된 데이터가 이긴다
  - [오답 · 함정: 로드 순서] 로드 순서로 강도를 정하지 않습니다. 정답의 근거: 로드 시점과 강도는 무관합니다.
- **D.** Load timing is irrelevant; R beats P / 로드 시점은 무관하고 R이 P보다 강하다 ✅
  - [정답] 로드 시점과 강도는 무관하며 R이 P보다 강합니다. 로드 시점과 강도는 무관합니다.

<details><summary>종합 해설</summary>

정답: D. 로드 시점과 강도는 무관합니다.  
  
왜 그런가요?  
페이로드는 나중에 로드되니 레퍼런스를 덮어쓴다고 생각하는 것은 오해입니다. 로드 시점과 강도는 무관하며 R이 P보다 강합니다.  
  
기억 팁: 늦게 도착해도 순번은 그대로.  
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 흔한 실수·로봇 예시

</details>

### Q-D2-126 · 2.2 · Intermediate · 적용 · doc-verified

A safety engineer must make sure a speed cap beats any value coming from references, variants, or inherits on /Cell/Robot. Where should the cap be authored?

> 안전 엔지니어가 /Cell/Robot에서 레퍼런스·배리언트·인헤릿으로 들어오는 어떤 값보다 속도 제한이 이기도록 해야 합니다. 제한 값을 어디에 작성해야 합니까?

- **A.** Inside the referenced asset / 레퍼런스된 에셋 안에
  - [오답 · 함정: 원본 수정] 에셋 안의 값은 바깥에서 R 한 칸이라 배리언트·인헤릿에 질 수 있습니다.
- **B.** Locally, in the shot's stack / 샷 스택에 로컬로 ✅
  - [정답] 현재 레이어 스택에 직접 적은 로컬 오피니언은 아크로 가져온 어떤 값보다 강합니다.
- **C.** In a class used by specializes / 스페셜라이즈용 클래스에
  - [오답 · 함정: 기본값] 스페셜라이즈는 가장 약한 아크라 다른 값에 집니다. 정답의 근거: 확실히 이기려면 로컬에 적습니다.
- **D.** In the payload's layer / 페이로드 레이어 안에
  - [오답 · 함정: 페이로드] 페이로드는 L·I·V·R보다 약합니다. 정답의 근거: 확실히 이기려면 로컬에 적습니다.

<details><summary>종합 해설</summary>

정답: B. 확실히 이기려면 로컬에 적습니다.  
  
왜 그런가요?  
L 로컬(Local)은 지금 레이어 스택에 직접 적은 값이며, 아크로 가져온 어떤 값보다 강합니다.  
  
기억 팁: 직접 적은 지시가 최우선.  
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 3단계 '두 번째 순서: 아크끼리 비교하는 LIVRPS', 핵심 용어

</details>

### Q-D2-127 · 2.2 · Intermediate · 분석 · doc-verified

In a shot, an asset's own internal sublayer sets torque = 8, and the shot's selected variant gives torque = 5. No local value exists. What is torque?

> 샷에서 에셋 내부의 서브레이어가 torque = 8을 정하고, 샷의 선택된 배리언트가 torque = 5를 정합니다. 로컬 값은 없습니다. torque는 무엇입니까?

- **A.** 6.5
  - [오답 · 함정: 평균] 값을 평균 내지 않습니다. 정답의 근거: 에셋 내부는 바깥에서 R 한 칸입니다.
- **B.** 8
  - [오답 · 함정: 깊은 값 우선] 에셋 안의 레이어 스택 결과는 바깥에서 R 한 칸으로 취급됩니다.
- **C.** 5 ✅
  - [정답] 에셋 내부 값은 바깥에서 보면 R 한 칸입니다. V가 R보다 강하므로 배리언트의 5가 이깁니다.
- **D.** 13
  - [오답 · 함정: 합산] 값을 더하지 않습니다. 정답의 근거: 에셋 내부는 바깥에서 R 한 칸입니다.

<details><summary>종합 해설</summary>

정답: C. 에셋 내부는 바깥에서 R 한 칸입니다.  
  
왜 그런가요?  
에셋 안에서 먼저 승자를 정하고, 바깥에서 보면 그 에셋 전체가 'R' 한 칸이 됩니다. 바깥의 V는 R보다 강합니다.  
  
기억 팁: 포장 안 결정 → 밖에선 한 상자.  
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 3단계 '두 번째 순서: 아크끼리 비교하는 LIVRPS', 5단계 '고급: 아크 안에 또 아크가 있을 때'

</details>

### Q-D2-128 · 2.2 · Advanced · 분석 · 심화 · code-verified

A motor references a vendor asset and also specializes a base class. A second motor only specializes the class. What does this code print?

> 모터 하나는 공급사 에셋을 레퍼런스하면서 베이스 클래스를 스페셜라이즈하고, 두 번째 모터는 클래스만 스페셜라이즈합니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
vendor = Sdf.Layer.CreateAnonymous()
vstage = Usd.Stage.Open(vendor)
vstage.DefinePrim("/Motor").CreateAttribute("torque", Sdf.ValueTypeNames.Double).Set(30.0)
vstage.SetDefaultPrim(vstage.GetPrimAtPath("/Motor"))
line = Usd.Stage.CreateInMemory()
line.CreateClassPrim("/_MotorBase").CreateAttribute("torque", Sdf.ValueTypeNames.Double).Set(10.0)
m1, m2 = line.DefinePrim("/Line/M1"), line.DefinePrim("/Line/M2")
for m in (m1, m2):
    m.GetSpecializes().AddSpecialize("/_MotorBase")
m1.GetReferences().AddReference(vendor.identifier)
print(m1.GetAttribute("torque").Get(), m2.GetAttribute("torque").Get())
```

- **A.** 30.0 10.0 ✅
  - [정답] 첫 모터는 레퍼런스(30)가 가장 약한 스페셜라이즈(10)를 이기고, 두 번째 모터는 다른 값이 없어 스페셜라이즈 기본값 10을 씁니다.
- **B.** 10.0 10.0
  - [오답 · 함정: 클래스 우선] 스페셜라이즈는 가장 약해 레퍼런스 값에 집니다. 정답의 근거: S는 기본값을 주되 모든 아크에 집니다.
- **C.** 30.0 None
  - [오답 · 함정: S 무시] 다른 오피니언이 없으면 스페셜라이즈 기본값이 쓰입니다.
- **D.** 20.0 10.0
  - [오답 · 함정: 평균] 값을 평균 내지 않습니다. 정답의 근거: S는 기본값을 주되 모든 아크에 집니다.

<details><summary>종합 해설</summary>

정답: A. S는 기본값을 주되 모든 아크에 집니다.  
  
왜 그런가요?  
S 스페셜라이즈(Specializes)는 어디서든 덮어쓸 수 있는 기본값입니다. 다른 오피니언이 있으면 지고, 없으면 그 값이 쓰입니다.  
  
기억 팁: 추천값은 아무도 말 안 할 때만.  
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 3단계 '두 번째 순서: 아크끼리 비교하는 LIVRPS'

</details>

### Q-D2-129 · 2.2 · Advanced · 분석 · 심화 · code-verified

A referenced arm gets a 'safe' variant that lowers its torque. What does this code print?

> 레퍼런스된 팔에 토크를 낮추는 'safe' 배리언트가 선택됩니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
arm_src = Sdf.Layer.CreateAnonymous()
src = Usd.Stage.Open(arm_src)
src.DefinePrim("/Arm").CreateAttribute("torque", Sdf.ValueTypeNames.Double).Set(30.0)
src.SetDefaultPrim(src.GetPrimAtPath("/Arm"))
bay = Usd.Stage.CreateInMemory()
arm = bay.DefinePrim("/Bay/Arm")
arm.GetReferences().AddReference(arm_src.identifier)
mode = arm.GetVariantSets().AddVariantSet("mode")
mode.AddVariant("safe")
mode.SetVariantSelection("safe")
with mode.GetVariantEditContext():
    arm.CreateAttribute("torque", Sdf.ValueTypeNames.Double).Set(5.0)
torque = arm.GetAttribute("torque")
print(torque.Get(), len(torque.GetPropertyStack()))
```

- **A.** 30.0 2
  - [오답 · 함정: 레퍼런스 우선] 레퍼런스는 배리언트보다 약합니다. 정답의 근거: V가 R을 이기고, 스택에는 두 출처가 모두 보입니다.
- **B.** 5.0 2 ✅
  - [정답] V가 R보다 강해 배리언트의 5.0이 이기고, 프로퍼티 스택에는 오피니언을 준 두 곳이 강한 순서로 나옵니다.
- **C.** 5.0 1
  - [오답 · 함정: 약한 출처 숨김] 프로퍼티 스택은 이긴 곳만이 아니라 오피니언을 준 모든 위치를 나열합니다.
- **D.** 17.5 2
  - [오답 · 함정: 평균] 값을 평균 내지 않습니다. 정답의 근거: V가 R을 이기고, 스택에는 두 출처가 모두 보입니다.

<details><summary>종합 해설</summary>

정답: B. V가 R을 이기고, 스택에는 두 출처가 모두 보입니다.  
  
왜 그런가요?  
V가 R보다 강하므로 배리언트 값이 이깁니다. attr.GetPropertyStack()을 호출하면 그 어트리뷰트에 오피니언을 준 위치가 강한 순서대로 나옵니다.  
  
기억 팁: 결재 라인엔 진 사람도 이름이 남는다.  
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 3단계 '두 번째 순서: 아크끼리 비교하는 LIVRPS', 6단계 '실제로 확인하는 방법'

</details>

### Q-D2-130 · 2.2 · Advanced · 분석 · doc-verified

A prim has: an inherited value 4 from a class, a selected variant value 6, a referenced value 8, and a payload value 9. A newly hired TD says the answer is 9 'because payloads are loaded last'. What is the actual value?

> 어떤 프림에 클래스에서 인헤릿한 값 4, 선택된 배리언트 값 6, 레퍼런스 값 8, 페이로드 값 9가 있습니다. 신입 TD는 '페이로드가 마지막에 로드되니' 9라고 합니다. 실제 값은 무엇입니까?

- **A.** 9
  - [오답 · 함정: 마지막 로드] 로드 시점과 강도는 무관하며 P는 L·I·V·R보다 약합니다.
- **B.** 4 ✅
  - [정답] 로컬 값이 없을 때 LIVRPS에서 가장 앞에 있는 I(인헤릿)의 4가 이깁니다.
- **C.** 6
  - [오답 · 함정: 배리언트 우선] 배리언트는 인헤릿보다 약합니다. 정답의 근거: 로컬이 없으면 I가 가장 강합니다.
- **D.** 8
  - [오답 · 함정: 레퍼런스 우선] 레퍼런스는 인헤릿과 배리언트보다 약합니다. 정답의 근거: 로컬이 없으면 I가 가장 강합니다.

<details><summary>종합 해설</summary>

정답: B. 로컬이 없으면 I가 가장 강합니다.  
  
왜 그런가요?  
아크끼리는 L > I > V > R > P > S 순으로 강합니다. 로컬과 인헤릿이 배리언트보다 강하며, 로드 시점과 강도는 무관합니다.  
  
기억 팁: 회사 표준이 옵션·원본·짐을 모두 이긴다.  
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 3단계 '두 번째 순서: 아크끼리 비교하는 LIVRPS', 흔한 실수·로봇 예시

</details>

### Q-D2-131 · 2.3 · Beginner · 적용 · doc-verified

A warehouse needs forty identical shelving units placed at different paths. Which arc best meets this requirement?

> 창고에 똑같은 선반 유닛 40개를 서로 다른 경로에 배치해야 합니다. 이 요구사항에 가장 맞는 아크는 무엇입니까?

- **A.** Variant set / 배리언트 세트
  - [오답 · 함정: 대안] 배리언트 세트는 대안 중 하나를 고릅니다. 여러 위치에 배치하지 않습니다.
- **B.** Sublayer / 서브레이어
  - [오답 · 함정: 서브레이어 배치] 서브레이어는 같은 경로에 오피니언을 겹칠 뿐 한 에셋을 여러 경로에 놓지 못합니다.
- **C.** Specializes / 스페셜라이즈
  - [오답 · 함정: 기본값] 스페셜라이즈는 덮어쓸 수 있는 기본값을 줍니다. 배치 아크가 아닙니다.
- **D.** Reference / 레퍼런스 ✅
  - [정답] 같은 에셋을 여러 위치에 배치하라는 요구는 레퍼런스입니다. 반복이 많으면 instanceable 레퍼런스도 고려합니다.

<details><summary>종합 해설</summary>

정답: D. 여러 위치 배치 = 레퍼런스입니다.  
  
왜 그런가요?  
"같은 에셋을 여러 위치에 배치"하라는 요구는 레퍼런스입니다. 반복이 많다면 instanceable 레퍼런스를 고려합니다.  
  
기억 팁: 배치 = 레퍼런스.  
  
다시 볼 곳: 레슨 「요구사항에 맞는 아크 선택」 1단계 '같은 에셋을 여러 위치에 배치 → 레퍼런스'

</details>

### Q-D2-132 · 2.3 · Beginner · 적용 · doc-verified

A city-block scan is huge; artists want to open the scene fast and bring the scan in only when needed. Which arc?

> 도시 블록 스캔이 거대합니다. 아티스트는 장면을 빨리 열고 스캔은 필요할 때만 가져오려 합니다. 어떤 아크입니까?

- **A.** Payload / 페이로드 ✅
  - [정답] 무거운 디테일을 선택적으로 로드하라는 요구는 페이로드이며, 스테이지를 열 때 로드 여부를 정할 수 있습니다.
- **B.** Reference / 레퍼런스
  - [오답 · 함정: 레퍼런스 = 선택 로드] 레퍼런스는 항상 합성됩니다. 로드를 미루는 기능이 없습니다.
- **C.** Inherits / 인헤릿
  - [오답 · 함정: 전파] 인헤릿은 클래스 오피니언 전파용입니다. 정답의 근거: 선택적 로드 = 페이로드입니다.
- **D.** Sublayer / 서브레이어
  - [오답 · 함정: 레이어 추가] 서브레이어도 스택에 들어가면 함께 합성됩니다. 정답의 근거: 선택적 로드 = 페이로드입니다.

<details><summary>종합 해설</summary>

정답: A. 선택적 로드 = 페이로드입니다.  
  
왜 그런가요?  
"무거운 디테일을 선택적으로 로드"하라는 요구는 페이로드입니다. 스테이지를 열 때 로드 여부를 정할 수 있습니다.  
  
기억 팁: selectively load = 페이로드.  
  
다시 볼 곳: 레슨 「요구사항에 맞는 아크 선택」 2단계 '무거운 디테일을 선택적으로 로드 → 페이로드'

</details>

### Q-D2-133 · 2.3 · Beginner · 적용 · doc-verified

A forklift asset must offer three battery-pack options that users switch between. Which arc?

> 지게차 에셋이 사용자가 바꿔 고를 수 있는 배터리 팩 옵션 세 가지를 제공해야 합니다. 어떤 아크입니까?

- **A.** Three file copies / 파일 복사본 셋
  - [오답 · 함정: 파일 복사] 배리언트를 써야 할 곳에 파일 복사본을 여러 개 만드는 것은 흔한 실수입니다.
- **B.** Variant set / 배리언트 세트 ✅
  - [정답] 여러 대안 중 선택하라는 요구는 배리언트 세트입니다. 파일 복사본보다 관리가 쉽습니다.
- **C.** Payload arc / 페이로드 아크
  - [오답 · 함정: 로드 = 선택] 페이로드는 로드 여부만 제어합니다. 대안을 고르지 않습니다.
- **D.** Inherits arc / 인헤릿 아크
  - [오답 · 함정: 전파 = 선택] 인헤릿은 일괄 전파용입니다. 대안 선택이 아닙니다.

<details><summary>종합 해설</summary>

정답: B. 대안 선택 = 배리언트 세트입니다.  
  
왜 그런가요?  
"색상/모듈/LOD 등 여러 대안 중 선택"하라는 요구는 배리언트 세트입니다. 대안을 각각 다른 파일로 복사해 두는 것보다 관리가 쉽습니다.  
  
기억 팁: 옵션 고르기 = 배리언트.  
  
다시 볼 곳: 레슨 「요구사항에 맞는 아크 선택」 3단계 '여러 대안 중 선택 → 배리언트 세트'

</details>

### Q-D2-134 · 2.3 · Beginner · 적용 · doc-verified

Layout, physics, and lighting teams all edit /Factory/Line1 at the same time, each in their own file. Which arc organizes this?

> 레이아웃, 물리, 조명 팀이 동시에 각자 파일에서 /Factory/Line1을 편집합니다. 이를 정리하는 아크는 무엇입니까?

- **A.** Variant set / 배리언트 세트
  - [오답 · 함정: 대안] 배리언트는 하나만 고르는 장치라 세 팀의 작업을 동시에 반영하지 못합니다.
- **B.** Reference arc / 레퍼런스 아크
  - [오답 · 함정: 가져오기] 레퍼런스는 다른 프림을 가져와 배치합니다. 같은 경로에서 팀별 분업을 정리하지 않습니다.
- **C.** Sublayer / 서브레이어 ✅
  - [정답] 여러 팀이 같은 씬 경로에 각자 작업하라는 요구는 서브레이어(팀별 레이어)입니다.
- **D.** Payload arc / 페이로드 아크
  - [오답 · 함정: 로드 제어] 페이로드는 로드 제어용입니다. 분업 구조가 아닙니다.

<details><summary>종합 해설</summary>

정답: C. 팀별 분업, 같은 경로 = 서브레이어입니다.  
  
왜 그런가요?  
"여러 팀이 같은 씬 경로에 각자 작업"하라는 요구는 서브레이어(팀별 레이어)입니다. 팀마다 자기 레이어에만 쓰고, 씬 파일이 레이어들을 쌓습니다.  
  
기억 팁: 분업 = 서브레이어.  
  
다시 볼 곳: 레슨 「요구사항에 맞는 아크 선택」 4단계 '여러 팀이 같은 씬 경로에 각자 작업 → 서브레이어'

</details>

### Q-D2-135 · 2.3 · Beginner · 적용 · doc-verified

Every pallet in a scene should receive a new label color from one edit. Which arc?

> 장면의 모든 팔레트가 한 번의 수정으로 새 라벨 색을 받아야 합니다. 어떤 아크입니까?

- **A.** Variant / 배리언트
  - [오답 · 함정: 선택] 배리언트는 프림마다 선택해야 해 한 번 수정이 되지 않습니다.
- **B.** Payload / 페이로드
  - [오답 · 함정: 로드] 페이로드는 로드 제어용입니다. 일괄 전파를 하지 않습니다.
- **C.** Sublayer / 서브레이어
  - [오답 · 함정: 레이어 추가] 서브레이어는 같은 경로에 겹칠 뿐, 여러 프림에 전파하지 않습니다.
- **D.** Inherits / 인헤릿 ✅
  - [정답] 모든 같은 종류 프림에 한 번에 수정 사항을 전파하라는 요구는 인헤릿(클래스 프림)입니다.

<details><summary>종합 해설</summary>

정답: D. 일괄 전파 = 인헤릿입니다.  
  
왜 그런가요?  
"모든 같은 종류 프림에 한 번에 수정 사항 전파"는 인헤릿(클래스 프림)입니다.  
  
기억 팁: broadcast a change = 인헤릿.  
  
다시 볼 곳: 레슨 「요구사항에 맞는 아크 선택」 5단계 '일괄 전파는 인헤릿, 덮어쓸 수 있는 기본값은 스페셜라이즈'

</details>

### Q-D2-136 · 2.3 · Intermediate · 분석 · doc-verified

A team wants a default paint for all bolts that any layer, variant, or reference can override. They used Inherits, and now some overrides from references do not win. Which arc fits better?

> 팀이 어떤 레이어·배리언트·레퍼런스든 덮어쓸 수 있는 볼트 기본 색을 원했습니다. 인헤릿을 썼더니 레퍼런스의 일부 오버라이드가 이기지 못합니다. 더 맞는 아크는 무엇입니까?

- **A.** Payload / 페이로드
  - [오답 · 함정: 로드 제어] 페이로드는 로드 제어용이며 기본값 아크가 아닙니다.
- **B.** Specializes / 스페셜라이즈 ✅
  - [정답] 스페셜라이즈는 가장 약한 아크라 다른 어떤 오피니언도 그 기본값을 이길 수 있습니다.
- **C.** Stronger inherits / 더 강한 인헤릿
  - [오답 · 함정: 강도 조정] 인헤릿은 이미 V·R보다 강해 오히려 덮어쓰기를 막습니다.
- **D.** Sublayer stack / 서브레이어 스택
  - [오답 · 함정: 레이어] 서브레이어는 여러 프림에 기본값을 전파하지 않습니다. 정답의 근거: 덮어쓸 수 있는 기본값 = 스페셜라이즈입니다.

<details><summary>종합 해설</summary>

정답: B. 덮어쓸 수 있는 기본값 = 스페셜라이즈입니다.  
  
왜 그런가요?  
"기본값은 제공하되 어디서든 덮어쓸 수 있게"는 스페셜라이즈입니다. 가장 약한 기본값이 필요할 때 인헤릿을 쓰면 의도보다 강한 오피니언이 됩니다.  
  
기억 팁: 추천값 = 스페셜라이즈.  
  
다시 볼 곳: 레슨 「요구사항에 맞는 아크 선택」 5단계 '일괄 전파는 인헤릿, 덮어쓸 수 있는 기본값은 스페셜라이즈'

</details>

### Q-D2-137 · 2.3 · Intermediate · 분석 · doc-verified

A planner tries to place a conveyor at both /Line/A and /Line/B by adding conveyor.usd to the shot's subLayers twice. Why does this fail?

> 플래너가 컨베이어를 /Line/A와 /Line/B 두 곳에 두려고 conveyor.usd를 샷의 subLayers에 두 번 넣습니다. 왜 실패합니까?

- **A.** Sublayers can't place at two paths / 서브레이어는 두 경로 배치 불가 ✅
  - [정답] 서브레이어는 같은 경로에 오피니언을 겹칠 뿐, 한 에셋을 /A, /B 두 경로에 놓을 수 없습니다. 레퍼런스가 맞습니다.
- **B.** The file must be .usdz first / 파일을 먼저 .usdz로 바꿔야 한다
  - [오답 · 함정: 포맷] 포맷은 배치 경로와 관계없습니다. 정답의 근거: 여러 위치 배치는 서브레이어가 아니라 레퍼런스입니다.
- **C.** Two sublayers always average out / 서브레이어 둘은 항상 평균 낸다
  - [오답 · 함정: 평균] 오피니언은 평균 내지 않습니다. 핵심은 경로입니다. 정답의 근거: 여러 위치 배치는 서브레이어가 아니라 레퍼런스입니다.
- **D.** Sublayers only accept one file / 서브레이어는 파일 하나만 받는다
  - [오답 · 함정: 개수 제한] 여러 파일을 서브레이어할 수 있습니다. 문제는 경로입니다.

<details><summary>종합 해설</summary>

정답: A. 여러 위치 배치는 서브레이어가 아니라 레퍼런스입니다.  
  
왜 그런가요?  
서브레이어는 같은 경로에 오피니언을 겹칠 뿐, 한 에셋을 /A, /B 두 경로에 놓을 수 없습니다. 같은 에셋을 여러 위치에 배치하려면 레퍼런스를 씁니다.  
  
기억 팁: 겹치기로는 분신이 안 된다.  
  
다시 볼 곳: 레슨 「요구사항에 맞는 아크 선택」 1단계 '같은 에셋을 여러 위치에 배치 → 레퍼런스'

</details>

### Q-D2-138 · 2.3 · Intermediate · 적용 · doc-verified

Requirement: '30 robots in a cell; each can choose a gripper; high-res meshes load only on demand.' Which arc set fits?

> 요구사항: '셀에 로봇 30대, 각자 그리퍼 선택 가능, 고해상도 메시는 필요할 때만 로드.' 맞는 아크 묶음은 무엇입니까?

- **A.** Reference only, for everything / 모든 것을 레퍼런스 하나로
  - [오답 · 함정: 단일 아크] 레퍼런스만으로는 대안 선택과 로드 제어를 할 수 없습니다.
- **B.** Sublayer + inherits + specializes / 서브레이어 + 인헤릿 + 스페셜라이즈
  - [오답 · 함정: 엉뚱한 조합] 세 요구사항 중 어느 것도 이 조합과 맞지 않습니다.
- **C.** Reference + variant set + payload / 레퍼런스 + 배리언트 세트 + 페이로드 ✅
  - [정답] 배치는 레퍼런스, 그리퍼 선택은 배리언트 세트, 선택적 로드는 페이로드입니다. 요구사항이 여러 개면 조합합니다.
- **D.** Payload + sublayer + file copies / 페이로드 + 서브레이어 + 파일 복사본
  - [오답 · 함정: 복사] 그리퍼마다 파일을 복사하는 것은 배리언트보다 관리가 어렵습니다.

<details><summary>종합 해설</summary>

정답: C. 요구사항마다 아크를 골라 조합합니다.  
  
왜 그런가요?  
여러 요구사항이 동시에 있으면 아크를 조합합니다. 예: '로봇 30대를 배치하고, 각 로봇은 그리퍼 종류를 고를 수 있으며, 고해상도 메시는 필요할 때만 로드' → 레퍼런스 + 배리언트 세트 + 페이로드.  
  
기억 팁: 배치·선택·로드.  
  
다시 볼 곳: 레슨 「요구사항에 맞는 아크 선택」 6단계 '요구사항이 여러 개면 조합'

</details>

### Q-D2-139 · 2.3 · Beginner · 이해 · doc-verified

What is the recommended first step when an exam scenario asks 'which arc best meets the requirement'?

> 시험 시나리오가 '요구사항에 가장 맞는 아크는?'이라고 물을 때 권장되는 첫 단계는 무엇입니까?

- **A.** Choose the arc with fewest files / 파일 수가 가장 적은 아크를 고른다
  - [오답 · 함정: 파일 수] 파일 수는 아크 선택 기준이 아닙니다. 정답의 근거: 먼저 요구사항의 동사를 찾습니다.
- **B.** Pick the strongest arc in LIVRPS / LIVRPS에서 가장 강한 아크를 고른다
  - [오답 · 함정: 강도 기준] 강도는 충돌 해결 규칙입니다. 요구사항에 맞는 아크를 고르는 기준이 아닙니다.
- **C.** Always start with a sublayer / 항상 서브레이어부터 시작한다
  - [오답 · 함정: 서브레이어 만능] 모든 문제를 서브레이어로 풀려는 것은 흔한 실수입니다.
- **D.** Find the requirement's key verb / 요구사항의 핵심 동사를 찾는다 ✅
  - [정답] 배치, 선택적 로드, 대안 선택, 분업, 일괄 전파, 덮어쓸 수 있는 기본값 같은 핵심 동사를 먼저 찾습니다.

<details><summary>종합 해설</summary>

정답: D. 먼저 요구사항의 동사를 찾습니다.  
  
왜 그런가요?  
요구사항의 핵심 동사(배치, 선택적 로드, 대안 선택, 분업, 일괄 전파, 덮어쓸 수 있는 기본값)를 먼저 찾습니다. 키워드마다 맞는 아크가 정해져 있습니다.  
  
기억 팁: 공구 이름보다 할 일을 먼저.  
  
다시 볼 곳: 레슨 「요구사항에 맞는 아크 선택」 핵심 먼저: 3줄 요약

</details>

### Q-D2-140 · 2.3 · Intermediate · 적용 · doc-verified

A robot model has LOD0, LOD1, and LOD2 versions, and each shot picks one. Which arc should hold them?

> 로봇 모델에 LOD0, LOD1, LOD2 버전이 있고 샷마다 하나를 고릅니다. 어떤 아크에 담아야 합니까?

- **A.** Inherits from LOD2 / LOD2에서 인헤릿
  - [오답 · 함정: 인헤릿] 인헤릿은 전파 장치입니다. 대안 선택이 아닙니다. 정답의 근거: LOD 선택 = 배리언트 세트입니다.
- **B.** Three payloads loaded together / 함께 로드한 페이로드 셋
  - [오답 · 함정: 페이로드 셋] 셋을 함께 로드하면 하나만 고르는 요구와 맞지 않습니다.
- **C.** A sublayer per LOD / LOD마다 서브레이어
  - [오답 · 함정: 서브레이어] 서브레이어는 모두 겹쳐서 하나만 고를 수 없습니다.
- **D.** A variant set / 배리언트 세트 ✅
  - [정답] LOD처럼 여러 대안 중 하나를 고르는 요구는 배리언트 세트입니다. LOD 선택 = 배리언트 세트입니다.

<details><summary>종합 해설</summary>

정답: D. LOD 선택 = 배리언트 세트입니다.  
  
왜 그런가요?  
"색상/모듈/LOD 등 여러 대안 중 선택"하라는 요구는 배리언트 세트입니다.  
  
기억 팁: LOD 고르기 = 배리언트.  
  
다시 볼 곳: 레슨 「요구사항에 맞는 아크 선택」 3단계 '여러 대안 중 선택 → 배리언트 세트'

</details>

### Q-D2-141 · 2.3 · Intermediate · 분석 · doc-verified

A team made 'robot_red.usd', 'robot_blue.usd', and 'robot_green.usd' as full copies. Every geometry fix now must be applied three times. What should they have used?

> 팀이 'robot_red.usd', 'robot_blue.usd', 'robot_green.usd'를 통째로 복사해 만들었습니다. 이제 지오메트리 수정을 세 번씩 해야 합니다. 무엇을 썼어야 했습니까?

- **A.** One asset, color variant set / 에셋 하나 + 색 배리언트 ✅
  - [정답] 대안을 각각 다른 파일로 복사해 두는 것보다 배리언트 세트로 관리하는 편이 쉽습니다.
- **B.** Three payloads, one per color / 색마다 페이로드를 하나씩 두기
  - [오답 · 함정: 페이로드] 페이로드는 로드 제어용이라 대안 선택 문제를 풀지 않습니다.
- **C.** A sublayer for each copy / 복사본마다 서브레이어 하나씩
  - [오답 · 함정: 서브레이어] 복사본을 쌓아도 같은 수정을 여러 번 해야 하는 문제는 남습니다.
- **D.** A relocate per color / 색마다 리로케이트를 하나씩
  - [오답 · 함정: 리로케이트] 리로케이트는 경로를 옮겨 보이게 할 뿐입니다. 정답의 근거: 대안은 복사본이 아니라 배리언트로 둡니다.

<details><summary>종합 해설</summary>

정답: A. 대안은 복사본이 아니라 배리언트로 둡니다.  
  
왜 그런가요?  
"색상/모듈/LOD 등 여러 대안 중 선택"하라는 요구는 배리언트 세트입니다. 대안을 각각 다른 파일로 복사해 두는 것보다 관리가 쉽습니다.  
  
기억 팁: 복사 세 벌 대신 메뉴 하나.  
  
다시 볼 곳: 레슨 「요구사항에 맞는 아크 선택」 3단계 '여러 대안 중 선택 → 배리언트 세트'

</details>

### Q-D2-142 · 2.3 · Advanced · 분석 · 심화 · code-verified

A class prim is used to broadcast a default; one robot is meant to override it with a referenced value. What does this code print?

> 기본값을 전파하려고 클래스 프림을 썼고, 한 로봇은 레퍼런스 값으로 덮어쓰려 합니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
paint_src = Sdf.Layer.CreateAnonymous()
ps = Usd.Stage.Open(paint_src)
ps.DefinePrim("/Bot").CreateAttribute("paint", Sdf.ValueTypeNames.String).Set("orange")
ps.SetDefaultPrim(ps.GetPrimAtPath("/Bot"))
cell = Usd.Stage.CreateInMemory()
cell.CreateClassPrim("/_Paint").CreateAttribute("paint", Sdf.ValueTypeNames.String).Set("gray")
bot = cell.DefinePrim("/Cell/Bot")
bot.GetInherits().AddInherit("/_Paint")
bot.GetReferences().AddReference(paint_src.identifier)
print(bot.GetAttribute("paint").Get())
```

- **A.** orange
  - [오답 · 함정: 레퍼런스 우선] 인헤릿은 레퍼런스보다 강합니다. 레퍼런스 값이 이기지 못합니다.
- **B.** gray ✅
  - [정답] 인헤릿(I)은 레퍼런스(R)보다 강해 클래스의 gray가 이깁니다. 덮어쓸 수 있는 기본값이 필요했다면 스페셜라이즈가 맞습니다.
- **C.** None
  - [오답 · 함정: 클래스 무시] 클래스 프림의 오피니언은 인헤릿으로 전파됩니다. 정답의 근거: 인헤릿은 레퍼런스보다 강합니다.
- **D.** gray orange
  - [오답 · 함정: 둘 다 출력] 어트리뷰트 값은 하나로 정해집니다. 정답의 근거: 인헤릿은 레퍼런스보다 강합니다.

<details><summary>종합 해설</summary>

정답: B. 인헤릿은 레퍼런스보다 강합니다.  
  
왜 그런가요?  
가장 약한 기본값이 필요할 때 인헤릿을 사용하면 의도보다 강한 오피니언이 됩니다. 스페셜라이즈는 가장 약한 아크라서 다른 어떤 오피니언도 이 기본값을 이길 수 있습니다.  
  
기억 팁: 기본값인데 너무 셌다.  
  
다시 볼 곳: 레슨 「요구사항에 맞는 아크 선택」 5단계 '일괄 전파는 인헤릿, 덮어쓸 수 있는 기본값은 스페셜라이즈'

</details>

### Q-D2-143 · 2.3 · Advanced · 분석 · doc-verified

A digital-twin plan says: 'Place 500 identical racks; let QA swap rack versions per shot; keep each rack's scan unloaded until inspected; give all racks one editable default color that anything can override.' Which arc set fits all four?

> 디지털 트윈 계획: '같은 랙 500개 배치, QA가 샷마다 랙 버전 교체, 각 랙의 스캔은 검사 전까지 언로드, 모든 랙에 무엇이든 덮어쓸 수 있는 기본 색 하나.' 네 가지 모두에 맞는 아크 묶음은 무엇입니까?

- **A.** Reference, payload, payload, inherits / 레퍼런스, 페이로드, 페이로드, 인헤릿
  - [오답 · 함정: 페이로드 선택] 페이로드는 대안 선택을 하지 않습니다. 정답의 근거: 요구사항 넷 = 아크 넷의 조합입니다.
- **B.** Reference, variant, payload, inherits / 레퍼런스, 배리언트, 페이로드, 인헤릿
  - [오답 · 함정: 인헤릿 기본값] 인헤릿은 강해서 '무엇이든 덮어쓸 수 있는' 기본값과 맞지 않습니다.
- **C.** Sublayer, variant, payload, specializes / 서브레이어, 배리언트, 페이로드, 스페셜라이즈
  - [오답 · 함정: 서브레이어 배치] 서브레이어로는 한 에셋을 500개 경로에 놓을 수 없습니다.
- **D.** Reference, variant, payload, specializes / 레퍼런스, 배리언트, 페이로드, 스페셜라이즈 ✅
  - [정답] 배치는 레퍼런스, 버전 교체는 배리언트, 선택적 로드는 페이로드, 덮어쓸 수 있는 기본값은 스페셜라이즈입니다.

<details><summary>종합 해설</summary>

정답: D. 요구사항 넷 = 아크 넷의 조합입니다.  
  
왜 그런가요?  
키워드마다 맞는 아크가 정해져 있습니다: 여러 위치 배치는 레퍼런스, 대안 선택은 배리언트 세트, 필요할 때만 로드는 페이로드, 덮어쓸 수 있는 기본값은 스페셜라이즈입니다.  
  
기억 팁: 동사 넷, 공구 넷.  
  
다시 볼 곳: 레슨 「요구사항에 맞는 아크 선택」 1단계 '같은 에셋을 여러 위치에 배치 → 레퍼런스', 2단계 '무거운 디테일을 선택적으로 로드 → 페이로드', 5단계 '일괄 전파는 인헤릿, 덮어쓸 수 있는 기본값은 스페셜라이즈'

</details>

### Q-D2-144 · 2.3 · Beginner · 기억 · doc-verified

What is a class prim, as used with the Inherits arc?

> 인헤릿 아크와 함께 쓰는 클래스 프림이란 무엇입니까?

- **A.** A prim whose type is always Mesh / 타입이 항상 Mesh인 프림
  - [오답 · 함정: 타입] 클래스 프림은 타입과 관계없이 class 지정자로 정의합니다.
- **B.** A shared, unrendered opinion holder / 렌더 안 되는 공유용 프림 ✅
  - [정답] 클래스 프림은 class 지정자로 정의된, 직접 렌더되지 않는 공유 오피니언용 프림입니다.
- **C.** A prim that loads only on demand / 필요할 때만 로드되는 프림
  - [오답 · 함정: 페이로드] 필요할 때 로드는 페이로드의 특징입니다. 정답의 근거: 클래스 프림은 공유 오피니언을 담는 렌더되지 않는 프림입니다.
- **D.** The root prim found in every layer / 모든 레이어에 있는 루트 프림
  - [오답 · 함정: 루트] 클래스 프림이 루트 프림을 뜻하지는 않습니다. 정답의 근거: 클래스 프림은 공유 오피니언을 담는 렌더되지 않는 프림입니다.

<details><summary>종합 해설</summary>

정답: B. 클래스 프림은 공유 오피니언을 담는 렌더되지 않는 프림입니다.  
  
왜 그런가요?  
Class prim은 class 지정자로 정의된, 직접 렌더되지 않는 공유 오피니언용 프림입니다. 인헤릿으로 여러 프림에 오피니언을 전파합니다.  
  
기억 팁: class = 공용 서식, 직접 쓰지 않음.  
  
다시 볼 곳: 레슨 「요구사항에 맞는 아크 선택」 핵심 용어

</details>

### Q-D2-145 · 2.3 · Beginner · 적용 · doc-verified

A scene repeats the same bolt asset 20,000 times. Besides referencing it, what should the team consider?

> 장면에 같은 볼트 에셋이 2만 번 반복됩니다. 레퍼런스 외에 팀이 고려해야 할 것은 무엇입니까?

- **A.** Copying the file 20,000 times / 파일을 2만 번 복사해 두기
  - [오답 · 함정: 파일 복사] 복사는 관리와 메모리 비용만 늘립니다. 정답의 근거: 반복이 많으면 instanceable 레퍼런스입니다.
- **B.** A sublayer per bolt / 볼트마다 서브레이어를 하나씩
  - [오답 · 함정: 서브레이어] 서브레이어는 같은 경로를 겹칠 뿐이며 반복 배치에 맞지 않습니다.
- **C.** A variant per bolt / 볼트마다 배리언트를 하나씩
  - [오답 · 함정: 배리언트] 배리언트는 대안 선택용입니다. 반복 비용을 줄이지 않습니다.
- **D.** Instanceable references / instanceable 지정 ✅
  - [정답] 반복이 많다면 instanceable 레퍼런스를 고려합니다. 반복이 많으면 instanceable 레퍼런스입니다.

<details><summary>종합 해설</summary>

정답: D. 반복이 많으면 instanceable 레퍼런스입니다.  
  
왜 그런가요?  
"같은 에셋을 여러 위치에 배치"하라는 요구는 레퍼런스입니다. 반복이 많다면 instanceable 레퍼런스를 고려합니다.  
  
기억 팁: 많이 반복 = 공유.  
  
다시 볼 곳: 레슨 「요구사항에 맞는 아크 선택」 1단계 '같은 에셋을 여러 위치에 배치 → 레퍼런스'

</details>

### Q-D2-146 · 2.3 · Beginner · 기억 · doc-verified

In an exam scenario, which arc does the phrase 'selectively load' point to?

> 시험 시나리오에서 'selectively load'라는 표현은 어떤 아크를 가리킵니까?

- **A.** Inherits / 인헤릿
  - [오답 · 함정: 전파] 인헤릿은 broadcast a change에 해당합니다.
- **B.** Specializes / 스페셜라이즈
  - [오답 · 함정: 기본값] 스페셜라이즈는 덮어쓸 수 있는 기본값입니다. 로드와 관계없습니다.
- **C.** Payload / 페이로드 ✅
  - [정답] selectively load는 선택적으로 로드한다는 뜻으로, 페이로드에 해당합니다.
- **D.** Sublayer / 서브레이어
  - [오답 · 함정: 분업] 서브레이어는 팀별 분업에 해당합니다. 정답의 근거: selectively load = 페이로드입니다.

<details><summary>종합 해설</summary>

정답: C. selectively load = 페이로드입니다.  
  
왜 그런가요?  
시험 영어 selectively load는 선택적으로 로드하다(페이로드), broadcast a change는 변경을 한꺼번에 전파하다(인헤릿)입니다.  
  
기억 팁: load가 보이면 payload.  
  
다시 볼 곳: 레슨 「요구사항에 맞는 아크 선택」 2단계 '무거운 디테일을 선택적으로 로드 → 페이로드'

</details>

### Q-D2-147 · 2.3 · Beginner · 기억 · doc-verified

In an exam scenario, which arc does 'broadcast a change to all similar prims' point to?

> 시험 시나리오에서 'broadcast a change to all similar prims'는 어떤 아크를 가리킵니까?

- **A.** Reference / 레퍼런스
  - [오답 · 함정: 배치] 레퍼런스는 여러 위치 배치에 해당합니다. 정답의 근거: broadcast = 인헤릿입니다.
- **B.** Payload / 페이로드
  - [오답 · 함정: 로드] 페이로드는 selectively load에 해당합니다. 정답의 근거: broadcast = 인헤릿입니다.
- **C.** Variant set / 배리언트 세트
  - [오답 · 함정: 선택] 배리언트 세트는 대안 중 선택입니다. 정답의 근거: broadcast = 인헤릿입니다.
- **D.** Inherits / 인헤릿 ✅
  - [정답] broadcast a change는 변경을 한꺼번에 전파한다는 뜻으로, 클래스 프림을 쓰는 인헤릿입니다.

<details><summary>종합 해설</summary>

정답: D. broadcast = 인헤릿입니다.  
  
왜 그런가요?  
"모든 같은 종류 프림에 한 번에 수정 사항 전파"는 인헤릿(클래스 프림)입니다.  
  
기억 팁: broadcast = 방송 = 인헤릿.  
  
다시 볼 곳: 레슨 「요구사항에 맞는 아크 선택」 5단계 '일괄 전파는 인헤릿, 덮어쓸 수 있는 기본값은 스페셜라이즈'

</details>

### Q-D2-148 · 2.3 · Beginner · 이해 · doc-verified

Why is Specializes the right choice for 'a default that anything can override'?

> '무엇이든 덮어쓸 수 있는 기본값'에 스페셜라이즈가 맞는 이유는 무엇입니까?

- **A.** It loads only on demand / 필요할 때만 로드되어서
  - [오답 · 함정: 페이로드] 로드 제어는 페이로드의 특징입니다. 정답의 근거: 가장 약해서 무엇이든 이깁니다.
- **B.** It is the strongest arc / 가장 강한 아크라서
  - [오답 · 함정: 가장 강함] 가장 강하면 오히려 덮어쓰기가 어려워집니다. 정답의 근거: 가장 약해서 무엇이든 이깁니다.
- **C.** It is the weakest arc / 가장 약한 아크라서 ✅
  - [정답] 스페셜라이즈는 가장 약한 아크라서 다른 어떤 오피니언도 이 기본값을 이길 수 있습니다.
- **D.** It copies values to each prim / 값을 프림마다 복사해서
  - [오답 · 함정: 복사] 스페셜라이즈는 값을 복사하지 않고 합성합니다. 정답의 근거: 가장 약해서 무엇이든 이깁니다.

<details><summary>종합 해설</summary>

정답: C. 가장 약해서 무엇이든 이깁니다.  
  
왜 그런가요?  
"기본값은 제공하되 어디서든 덮어쓸 수 있게"는 스페셜라이즈입니다. 스페셜라이즈는 가장 약한 아크라서 다른 어떤 오피니언도 이 기본값을 이길 수 있습니다.  
  
기억 팁: 가장 약한 추천값.  
  
다시 볼 곳: 레슨 「요구사항에 맞는 아크 선택」 5단계 '일괄 전파는 인헤릿, 덮어쓸 수 있는 기본값은 스페셜라이즈'

</details>

### Q-D2-149 · 2.3 · Intermediate · 적용 · doc-verified

A sim team, a look-dev team, and a layout team share a robot cell. Each robot should also offer two sensor packs. Which combination fits?

> 시뮬레이션 팀, 룩데브 팀, 레이아웃 팀이 로봇 셀을 공유합니다. 각 로봇은 센서 팩 두 종류도 제공해야 합니다. 어떤 조합이 맞습니까?

- **A.** Team sublayers + a sensor variant set / 팀별 서브레이어 + 센서 배리언트 세트 ✅
  - [정답] 같은 경로에서 팀별 분업은 서브레이어, 센서 팩 선택은 배리언트 세트입니다.
- **B.** Team payloads + sensor sublayers / 팀별 페이로드 + 센서 서브레이어
  - [오답 · 함정: 역할 혼동] 페이로드는 분업 구조가 아니고, 서브레이어는 대안 선택을 못 합니다.
- **C.** One shared file + sensor file copies / 공유 파일 하나 + 센서 파일 복사본
  - [오답 · 함정: 단일 파일] 한 파일을 함께 고치면 충돌하고, 복사본은 관리가 어렵습니다.
- **D.** Team inherits + sensor references / 팀별 인헤릿 + 센서 레퍼런스
  - [오답 · 함정: 인헤릿 분업] 인헤릿은 일괄 전파용이라 팀 분업 구조가 아닙니다.

<details><summary>종합 해설</summary>

정답: A. 분업은 서브레이어, 선택은 배리언트입니다.  
  
왜 그런가요?  
"여러 팀이 같은 씬 경로에 각자 작업"은 서브레이어, "여러 대안 중 선택"은 배리언트 세트입니다. 요구사항이 여러 개면 아크를 조합합니다.  
  
기억 팁: 분업 + 옵션.  
  
다시 볼 곳: 레슨 「요구사항에 맞는 아크 선택」 3단계 '여러 대안 중 선택 → 배리언트 세트', 4단계 '여러 팀이 같은 씬 경로에 각자 작업 → 서브레이어'

</details>

### Q-D2-150 · 2.3 · Intermediate · 분석 · doc-verified

A reviewer opens a large factory and finds every heavy machine already loaded, though the plan said 'load on demand'. The machines were brought in with references. What is the fix?

> 리뷰어가 큰 공장을 열었더니 계획은 '필요할 때 로드'였는데 무거운 기계가 이미 모두 로드되어 있습니다. 기계는 레퍼런스로 들여왔습니다. 해결책은 무엇입니까?

- **A.** Bring heavy parts in as payloads / 무거운 부분을 페이로드로 들인다 ✅
  - [정답] 페이로드는 스테이지를 열 때 로드 여부를 정할 수 있습니다. 레퍼런스는 항상 합성됩니다.
- **B.** Switch the references to sublayers / 레퍼런스를 서브레이어로 바꾼다
  - [오답 · 함정: 서브레이어] 서브레이어도 로드 제어가 없습니다. 정답의 근거: 필요할 때 로드는 페이로드입니다.
- **C.** Add a variant named unloaded / unloaded라는 배리언트를 추가한다
  - [오답 · 함정: 배리언트] 배리언트는 대안 선택이며 로드 제어 장치가 아닙니다.
- **D.** Mark the machines as class prims / 기계를 클래스 프림으로 표시한다
  - [오답 · 함정: 클래스] 클래스 프림은 공유 오피니언용이며 로드를 미루지 않습니다.

<details><summary>종합 해설</summary>

정답: A. 필요할 때 로드는 페이로드입니다.  
  
왜 그런가요?  
"무거운 디테일을 선택적으로 로드"하라는 요구는 페이로드입니다. 스테이지를 열 때 로드 여부를 정할 수 있습니다.  
  
기억 팁: 무거우면 페이로드.  
  
다시 볼 곳: 레슨 「요구사항에 맞는 아크 선택」 2단계 '무거운 디테일을 선택적으로 로드 → 페이로드'

</details>

### Q-D2-151 · 2.3 · Intermediate · 적용 · doc-verified

All robot arms should share a standard joint-limit opinion that the lead can change once for everyone, and that local edits can still beat. Which arc fits?

> 모든 로봇 팔이 리드가 한 번에 바꿀 수 있는 표준 조인트 한계 오피니언을 공유하고, 로컬 편집은 여전히 이길 수 있어야 합니다. 어떤 아크가 맞습니까?

- **A.** A payload for each arm / 팔마다 페이로드를 하나씩
  - [오답 · 함정: 로드] 페이로드는 로드 제어용입니다. 정답의 근거: 일괄 전파는 인헤릿입니다.
- **B.** Inherit from a class / 클래스 프림에서 인헤릿 ✅
  - [정답] 모든 같은 종류 프림에 한 번에 전파하는 요구는 인헤릿입니다. 로컬 오피니언은 인헤릿보다 강하므로 이길 수 있습니다.
- **C.** A sublayer for each arm / 팔마다 서브레이어를 하나씩
  - [오답 · 함정: 레이어] 팔마다 레이어를 두면 한 번에 바꾸는 효과가 없습니다.
- **D.** A variant for each arm / 팔마다 배리언트를 하나씩
  - [오답 · 함정: 선택] 배리언트는 대안을 고르는 장치입니다. 정답의 근거: 일괄 전파는 인헤릿입니다.

<details><summary>종합 해설</summary>

정답: B. 일괄 전파는 인헤릿입니다.  
  
왜 그런가요?  
"모든 같은 종류 프림에 한 번에 수정 사항 전파"는 인헤릿(클래스 프림)입니다. 로컬은 LIVRPS에서 인헤릿보다 강합니다.  
  
기억 팁: 회사 표준 = 인헤릿.  
  
다시 볼 곳: 레슨 「요구사항에 맞는 아크 선택」 5단계 '일괄 전파는 인헤릿, 덮어쓸 수 있는 기본값은 스페셜라이즈', 핵심 용어

</details>

### Q-D2-152 · 2.3 · Intermediate · 분석 · doc-verified

A layout team keeps all departments in one shared file and edit conflicts happen daily. Which change best fits the arc guidance?

> 레이아웃 팀이 모든 부서를 공유 파일 하나에 두어 매일 편집 충돌이 납니다. 아크 지침에 가장 맞는 변경은 무엇입니까?

- **A.** Load each department as a payload / 부서마다 페이로드로 로드한다
  - [오답 · 함정: 페이로드] 로드 제어는 편집 충돌을 해결하지 않습니다. 정답의 근거: 분업은 팀별 서브레이어입니다.
- **B.** Turn each department into a variant / 부서마다 배리언트로 만든다
  - [오답 · 함정: 배리언트] 배리언트는 하나만 선택되므로 모든 부서 작업을 함께 반영하지 못합니다.
- **C.** Give each team its own sublayer / 팀마다 자기 서브레이어를 준다 ✅
  - [정답] 여러 팀이 같은 씬 경로에 각자 작업하라는 요구는 서브레이어입니다. 팀마다 자기 레이어에만 씁니다.
- **D.** Make one class prim per team / 팀마다 클래스 프림을 만든다
  - [오답 · 함정: 클래스] 클래스는 공유 오피니언용입니다. 분업 구조가 아닙니다.

<details><summary>종합 해설</summary>

정답: C. 분업은 팀별 서브레이어입니다.  
  
왜 그런가요?  
"여러 팀이 같은 씬 경로에 각자 작업"하라는 요구는 서브레이어(팀별 레이어)입니다. 팀마다 자기 레이어에만 쓰고, 씬 파일이 레이어들을 쌓습니다.  
  
기억 팁: 각자 필름 한 장.  
  
다시 볼 곳: 레슨 「요구사항에 맞는 아크 선택」 4단계 '여러 팀이 같은 씬 경로에 각자 작업 → 서브레이어'

</details>

### Q-D2-153 · 2.3 · Intermediate · 이해 · doc-verified

A requirement lists 'place many', 'choose options', and 'load later'. Why should the answer usually include more than one arc?

> 요구사항에 '많이 배치', '옵션 선택', '나중에 로드'가 있습니다. 답에 보통 아크가 둘 이상 들어가야 하는 이유는 무엇입니까?

- **A.** One arc can never be used alone / 아크는 절대 혼자 쓸 수 없다
  - [오답 · 함정: 단독 불가] 요구가 하나면 아크 하나로 충분합니다. 정답의 근거: 요구사항이 여러 개면 아크를 조합합니다.
- **B.** USD requires at least two arcs per prim / USD는 프림마다 아크 둘 이상을 요구한다
  - [오답 · 함정: 필수 개수] 그런 규칙은 없습니다. 요구사항에 따라 조합합니다.
- **C.** Each verb maps to a different arc / 동사마다 맞는 아크가 다르다 ✅
  - [정답] 키워드마다 맞는 아크가 정해져 있어, 요구사항이 여러 개면 아크를 조합합니다.
- **D.** More arcs always make files smaller / 아크가 많을수록 파일이 작아진다
  - [오답 · 함정: 용량] 아크 개수는 파일 크기와 관계없습니다. 정답의 근거: 요구사항이 여러 개면 아크를 조합합니다.

<details><summary>종합 해설</summary>

정답: C. 요구사항이 여러 개면 아크를 조합합니다.  
  
왜 그런가요?  
키워드마다 맞는 아크가 정해져 있습니다. 여러 요구사항이 동시에 있으면 아크를 조합합니다.  
  
기억 팁: 동사 셋 → 공구 셋.  
  
다시 볼 곳: 레슨 「요구사항에 맞는 아크 선택」 핵심 먼저: 3줄 요약

</details>

### Q-D2-154 · 2.3 · Advanced · 분석 · 심화 · code-verified

A tablet asset offers LOD variants and a shot switches its selection. What does this code print?

> 태블릿 에셋이 LOD 배리언트를 제공하고 샷이 선택을 바꿉니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
kiosk = Usd.Stage.CreateInMemory()
tab = kiosk.DefinePrim("/Kiosk/Tablet")
lod = tab.GetVariantSets().AddVariantSet("lod")
for name, faces in [("low", 200), ("high", 20000)]:
    lod.AddVariant(name)
    lod.SetVariantSelection(name)
    with lod.GetVariantEditContext():
        tab.CreateAttribute("faceCount", Sdf.ValueTypeNames.Int).Set(faces)
lod.SetVariantSelection("low")
first = tab.GetAttribute("faceCount").Get()
lod.SetVariantSelection("high")
print(first, tab.GetAttribute("faceCount").Get())
```

- **A.** 20200 20200
  - [오답 · 함정: 합산] 대안의 값을 더하지 않습니다. 선택된 하나만 보입니다. 정답의 근거: 배리언트 선택을 바꾸면 결과가 바뀝니다.
- **B.** 20000 20000
  - [오답 · 함정: 마지막 작성 고정] 선택을 바꾸기 전에는 low 대안의 값이 보입니다.
- **C.** 200 200
  - [오답 · 함정: 선택 무시] 선택을 high로 바꾸면 그 대안의 값으로 바뀝니다.
- **D.** 200 20000 ✅
  - [정답] 배리언트 세트는 이름 붙은 대안 중 하나를 선택하며, 선택만 바꾸면 같은 프림이 다른 값을 보여 줍니다.

<details><summary>종합 해설</summary>

정답: D. 배리언트 선택을 바꾸면 결과가 바뀝니다.  
  
왜 그런가요?  
"색상/모듈/LOD 등 여러 대안 중 선택"하라는 요구는 배리언트 세트입니다. 선택만 바꾸면 같은 에셋이 다른 모습이 됩니다.  
  
기억 팁: 메뉴만 바꾸면 접시가 바뀐다.  
  
다시 볼 곳: 레슨 「요구사항에 맞는 아크 선택」 3단계 '여러 대안 중 선택 → 배리언트 세트'

</details>

### Q-D2-155 · 2.3 · Advanced · 분석 · doc-verified

A team modeled 'all chairs share a default color that any shot can override' with Inherits. A shot's referenced chair asset carries red, but chairs still show the class color. Which redesign fixes it with the least change?

> 팀이 '모든 의자가 어떤 샷에서든 덮어쓸 수 있는 기본 색을 공유'를 인헤릿으로 만들었습니다. 샷에서 레퍼런스한 의자 에셋은 red를 가지는데 의자는 여전히 클래스 색입니다. 가장 적은 변경으로 고치는 재설계는 무엇입니까?

- **A.** Add a variant named red to the class / 클래스에 red 배리언트를 추가한다
  - [오답 · 함정: 배리언트] 의자마다 선택해야 하고, 기본값 강도 문제도 남습니다.
- **B.** Move the class into a payload / 클래스를 페이로드 안으로 옮긴다
  - [오답 · 함정: 페이로드] 페이로드는 로드 제어용이며 강도 문제를 의도대로 풀지 않습니다.
- **C.** Change the Inherits arc to Specializes / 인헤릿 아크를 스페셜라이즈로 바꾼다 ✅
  - [정답] 스페셜라이즈는 가장 약한 아크라 레퍼런스의 red가 기본값을 이깁니다. 덮어쓸 수 있는 기본값은 스페셜라이즈입니다.
- **D.** Sublayer the chair asset instead / 의자 에셋을 대신 서브레이어한다
  - [오답 · 함정: 서브레이어] 서브레이어는 여러 위치 배치를 못 하며 강도 설계를 바꾸지 않습니다.

<details><summary>종합 해설</summary>

정답: C. 덮어쓸 수 있는 기본값은 스페셜라이즈입니다.  
  
왜 그런가요?  
가장 약한 기본값이 필요할 때 인헤릿을 사용하면 의도보다 강한 오피니언이 됩니다. 스페셜라이즈는 가장 약한 아크라서 다른 어떤 오피니언도 이 기본값을 이길 수 있습니다.  
  
기억 팁: 기본값은 가장 약하게.  
  
다시 볼 곳: 레슨 「요구사항에 맞는 아크 선택」 5단계 '일괄 전파는 인헤릿, 덮어쓸 수 있는 기본값은 스페셜라이즈'

</details>

### Q-D2-156 · 2.3 · Advanced · 분석 · doc-verified

Which requirement-to-arc mapping contains an error?

> 요구사항과 아크의 짝 중 오류가 있는 것은 무엇입니까?

- **A.** Place one asset at two paths: sublayer / 한 에셋을 두 경로에 배치: 서브레이어 ✅
  - [정답] 서브레이어는 같은 경로에 오피니언을 겹칠 뿐 한 에셋을 두 경로에 놓을 수 없습니다. 여러 위치 배치는 레퍼런스입니다.
- **B.** Pick one of three gripper types: variant set / 그리퍼 세 종류 중 선택: 배리언트 세트
  - [오답 · 함정: 정상 짝] 대안 선택은 배리언트 세트가 맞습니다. 오류가 아닙니다.
- **C.** Load a dense scan on demand: payload / 촘촘한 스캔을 필요할 때 로드: 페이로드
  - [오답 · 함정: 정상 짝] 선택적 로드는 페이로드가 맞습니다. 정답의 근거: 여러 위치 배치를 서브레이어로 짝지은 것이 오류입니다.
- **D.** Broadcast one fix to all pallets: inherits / 한 수정을 모든 팔레트에 전파: 인헤릿
  - [오답 · 함정: 정상 짝] 일괄 전파는 인헤릿이 맞습니다. 정답의 근거: 여러 위치 배치를 서브레이어로 짝지은 것이 오류입니다.

<details><summary>종합 해설</summary>

정답: A. 여러 위치 배치를 서브레이어로 짝지은 것이 오류입니다.  
  
왜 그런가요?  
서브레이어는 같은 경로에 오피니언을 겹칠 뿐, 한 에셋을 /A, /B 두 경로에 놓을 수 없습니다. 여러 위치 배치는 레퍼런스, 대안 선택은 배리언트, 선택적 로드는 페이로드, 일괄 전파는 인헤릿입니다.  
  
기억 팁: 배치는 레퍼런스.  
  
다시 볼 곳: 레슨 「요구사항에 맞는 아크 선택」 1단계 '같은 에셋을 여러 위치에 배치 → 레퍼런스'

</details>

### Q-D2-157 · 2.4 · Beginner · 기억 · doc-verified

In the 'library book and storage locker' analogy, what corresponds to a payload?

> '도서관 책과 창고 보관함' 비유에서 페이로드에 해당하는 것은 무엇입니까?

- **A.** The library's opening hours / 도서관이 문 여는 운영 시간
  - [오답 · 함정: 무관] 비유에서 로드 제어와 관계없는 요소입니다. 정답의 근거: 페이로드 = 필요할 때 여는 보관함입니다.
- **B.** A book already open on the desk / 책상에 이미 펼쳐 둔 책 한 권
  - [오답 · 함정: 레퍼런스와 혼동] 바로 펼쳐 두는 책은 레퍼런스입니다. 정답의 근거: 페이로드 = 필요할 때 여는 보관함입니다.
- **C.** A photocopy of the whole library / 도서관 전체를 복사한 사본
  - [오답 · 함정: 복사] 컴포지션은 원본을 복사하지 않습니다. 정답의 근거: 페이로드 = 필요할 때 여는 보관함입니다.
- **D.** A locker key; fetch when needed / 열쇠만 두고 필요할 때 꺼냄 ✅
  - [정답] 페이로드는 창고 보관함 열쇠만 책상에 두고 필요할 때만 꺼내 오는 것에 해당합니다.

<details><summary>종합 해설</summary>

정답: D. 페이로드 = 필요할 때 여는 보관함입니다.  
  
왜 그런가요?  
레퍼런스는 도서관 책을 내 책상으로 가져와 바로 펼쳐 두는 것이고, 페이로드는 창고 보관함 열쇠만 책상에 두고 필요할 때만 꺼내 오는 것입니다.  
  
기억 팁: 열쇠만 들고 다니기.  
  
다시 볼 곳: 레슨 「레퍼런스와 페이로드」 쉬운 비유: 도서관 책과 창고 보관함

</details>

### Q-D2-158 · 2.4 · Beginner · 기억 · doc-verified

A script opens a factory with Usd.Stage.Open(path) and no other argument, and memory spikes as every heavy machine arrives at once. What explains this?

> 스크립트가 다른 인자 없이 Usd.Stage.Open(path)로 공장을 열자, 무거운 기계가 한꺼번에 들어와 메모리가 치솟습니다. 이유는 무엇입니까?

- **A.** It loads all payloads by default / 기본으로 모든 페이로드를 로드한다 ✅
  - [정답] Usd.Stage.Open(path)는 기본적으로 모든 페이로드를 로드합니다.
- **B.** It loads no payloads by default / 기본으로 페이로드를 하나도 안 로드한다
  - [오답 · 함정: 기본 = 언로드] 페이로드는 기본적으로 로드되지 않는다고 생각하는 것은 흔한 오해입니다.
- **C.** It loads only the first payload / 첫 번째 페이로드만 로드한다
  - [오답 · 함정: 첫 번째만] 기본 정책은 전부 로드입니다. 정답의 근거: 기본은 모두 로드입니다.
- **D.** References turned into payloads / 레퍼런스가 페이로드로 바뀌었다
  - [오답 · 함정: 자동 변환] 아크 종류는 저절로 바뀌지 않습니다. 원인은 기본 로드 정책입니다.

<details><summary>종합 해설</summary>

정답: A. 기본은 모두 로드입니다.  
  
왜 그런가요?  
Usd.Stage.Open(path)는 기본적으로 모든 페이로드를 로드합니다. 로드하지 않으려면 Usd.Stage.LoadNone을 줍니다.  
  
기억 팁: 기본 = LoadAll.  
  
다시 볼 곳: 레슨 「레퍼런스와 페이로드」 4단계 '코드로 로드 제어하기'

</details>

### Q-D2-159 · 2.4 · Beginner · 기억 · doc-verified

A nightly validator only checks prim names and kinds, and must never pull heavy geometry into memory. How should it open each file?

> 야간 검사기는 프림 이름과 kind만 확인하며, 무거운 지오메트리를 절대 메모리에 올리면 안 됩니다. 각 파일을 어떻게 열어야 합니까?

- **A.** Usd.Stage.Open(path, Usd.Stage.LoadAll)
  - [오답 · 함정: LoadAll] LoadAll은 모든 페이로드를 로드합니다. 기본 동작과 같습니다.
- **B.** Usd.Stage.Open(path, Usd.Stage.LoadNone) ✅
  - [정답] Usd.Stage.Open(path, Usd.Stage.LoadNone)은 페이로드를 로드하지 않고 엽니다.
- **C.** Usd.Stage.CreateNew(path, LoadNone)
  - [오답 · 함정: 새로 만들기] CreateNew는 새 레이어를 만듭니다. 기존 파일을 여는 호출이 아닙니다.
- **D.** Usd.Stage.Open(path).Unload()
  - [오답 · 함정: 열고 내리기] 인자 없는 Unload는 없으며, 열 때 이미 모두 로드됩니다.

<details><summary>종합 해설</summary>

정답: B. LoadNone으로 열면 페이로드를 로드하지 않습니다.  
  
왜 그런가요?  
Usd.Stage.Open(path, Usd.Stage.LoadNone)은 페이로드를 로드하지 않고 엽니다. 이후 stage.Load(경로)로 필요한 것만 로드합니다.  
  
기억 팁: None = 아무것도 안 싣고 출발.  
  
다시 볼 곳: 레슨 「레퍼런스와 페이로드」 4단계 '코드로 로드 제어하기'

</details>

### Q-D2-160 · 2.4 · Beginner · 이해 · doc-verified

A shot writes references = @./cart.usda@</Cart>. What does the </Cart> part do?

> 샷에 references = @./cart.usda@</Cart>라고 적혀 있습니다. </Cart> 부분은 무엇을 합니까?

- **A.** Creates a relationship to /Cart / /Cart로 가는 릴레이션십을 만든다
  - [오답 · 함정: 릴레이션십] 레퍼런스는 rel이 아니라 합성 아크입니다. 정답의 근거: </프림 경로>는 가져올 대상 프림입니다.
- **B.** Renames the shot's prim to Cart / 샷의 프림 이름을 Cart로 바꾼다
  - [오답 · 함정: 이름 변경] 샷 쪽 프림 이름은 바뀌지 않습니다. 가져올 대상을 고르는 부분입니다.
- **C.** Sets the file's defaultPrim / 그 파일의 defaultPrim을 정한다
  - [오답 · 함정: defaultPrim 작성] 레퍼런스는 대상 파일을 수정하지 않습니다.
- **D.** Names which prim to bring in / 가져올 프림을 지정한다 ✅
  - [정답] 레퍼런스는 파일과 프림 경로를 지정하며, </Cart>는 그 파일에서 가져올 프림입니다.

<details><summary>종합 해설</summary>

정답: D. </프림 경로>는 가져올 대상 프림입니다.  
  
왜 그런가요?  
references = @./robot.usda@</Robot> 처럼 파일과 프림 경로를 지정하며, 프림 경로를 생략하면 대상 레이어의 defaultPrim이 사용됩니다.  
  
기억 팁: @파일@</프림> = 어느 책의 몇 쪽.  
  
다시 볼 곳: 레슨 「레퍼런스와 페이로드」 1단계 '레퍼런스: 프림을 지정한 위치로 가져오기'

</details>

### Q-D2-161 · 2.4 · Beginner · 이해 · doc-verified

An asset librarian rejects any published asset file that does not declare a defaultPrim. Which problem does this rule prevent?

> 에셋 관리자가 defaultPrim을 선언하지 않은 게시 에셋 파일을 모두 반려합니다. 이 규칙은 어떤 문제를 막습니까?

- **A.** Assets becoming payloads / 에셋이 페이로드로 바뀌는 문제
  - [오답 · 함정: 페이로드] defaultPrim은 아크 종류를 바꾸지 않습니다.
- **B.** Files loading too slowly / 파일 로딩이 너무 느려지는 문제
  - [오답 · 함정: 속도] defaultPrim은 로드 속도와 관계없습니다. 정답의 근거: defaultPrim이 있어야 경로 없는 레퍼런스가 해석됩니다.
- **C.** Path-less references failing / 경로 없는 레퍼런스 실패 ✅
  - [정답] 프림 경로를 생략하면 대상 레이어의 defaultPrim이 사용되므로, 지정해 두면 경로 없이도 레퍼런스가 해석됩니다.
- **D.** Unauthorized edits to the file / 허가 없는 파일 편집 문제
  - [오답 · 함정: 잠금] defaultPrim은 권한이나 잠금과 관계없습니다. 정답의 근거: defaultPrim이 있어야 경로 없는 레퍼런스가 해석됩니다.

<details><summary>종합 해설</summary>

정답: C. defaultPrim이 있어야 경로 없는 레퍼런스가 해석됩니다.  
  
왜 그런가요?  
프림 경로를 생략하면 대상 레이어의 defaultPrim이 사용됩니다. 그래서 에셋 파일에는 defaultPrim을 지정하는 것이 좋은 습관입니다.  
  
기억 팁: 대표 출입문을 달아 두자.  
  
다시 볼 곳: 레슨 「레퍼런스와 페이로드」 1단계 '레퍼런스: 프림을 지정한 위치로 가져오기'

</details>

### Q-D2-162 · 2.4 · Beginner · 이해 · doc-verified

A colleague describes a payload as 'a stronger reference that also loads lazily'. Which part of that description is wrong?

> 동료가 페이로드를 '나중에 로드되기도 하는 더 강한 레퍼런스'라고 설명합니다. 이 설명에서 틀린 부분은 무엇입니까?

- **A.** 'Stronger'; it is weaker / '더 강한'. 실제로는 더 약하다 ✅
  - [정답] 강도 순서에서 페이로드(P)는 레퍼런스(R)보다 약합니다. P는 R보다 약합니다.
- **B.** 'Loads lazily'; it never loads / '나중에 로드'. 절대 안 로드된다
  - [오답 · 함정: 로드 안 됨] 페이로드는 로드할 수 있고 기본은 로드입니다. 틀린 부분은 강도 설명입니다.
- **C.** 'Reference'; it is a variant / '레퍼런스'. 사실은 배리언트다
  - [오답 · 함정: 배리언트] 페이로드는 로드 제어가 되는 레퍼런스이며 배리언트가 아닙니다.
- **D.** Nothing; it is fully correct / 없다. 모두 맞는 설명이다
  - [오답 · 함정: 모두 맞음] 강도 순서에서 P는 R보다 약하므로 '더 강한'은 틀립니다.

<details><summary>종합 해설</summary>

정답: A. P는 R보다 약합니다.  
  
왜 그런가요?  
페이로드는 로딩 제어 수단일 뿐입니다. 강도 순서에서 페이로드(P)는 레퍼런스(R)보다 약합니다.  
  
기억 팁: R 다음이 P.  
  
다시 볼 곳: 레슨 「레퍼런스와 페이로드」 6단계 '주의: 페이로드는 만능이 아니다'

</details>

### Q-D2-163 · 2.4 · Intermediate · 분석 · doc-verified

/Line/Press shows up empty in the viewer and the log shows a composition warning. The layout layer references vendor_press.usda with no prim path; that file holds /Press and /Spare but declares no defaultPrim. What explains the empty prim?

> /Line/Press가 뷰어에서 비어 있고 로그에 컴포지션 경고가 있습니다. 레이아웃 레이어가 프림 경로 없이 vendor_press.usda를 레퍼런스하며, 그 파일에는 /Press와 /Spare가 있지만 defaultPrim 선언이 없습니다. 빈 프림의 원인은 무엇입니까?

- **A.** The first root prim is used / 첫 번째 루트 프림을 쓴다
  - [오답 · 함정: 첫 프림 추정] USD는 대상을 추정하지 않습니다. 해석되지 않습니다.
- **B.** No target, so it is unresolved / 대상이 없어 해석 안 됨 ✅
  - [정답] 어느 프림을 가져올지 정할 수 없어 레퍼런스는 해석되지 않고 컴포지션 오류(경고)가 기록됩니다.
- **C.** All root prims are merged in / 모든 루트 프림을 합쳐 가져온다
  - [오답 · 함정: 전부] 여러 프림을 한 번에 합쳐 가져오지 않습니다. 정답의 근거: defaultPrim이 없으면 경로 없는 레퍼런스는 해석되지 않습니다.
- **D.** The stage refuses to open / 스테이지가 열리지 않는다
  - [오답 · 함정: 열기 실패] 스테이지는 열립니다. 그 레퍼런스만 해석되지 않습니다.

<details><summary>종합 해설</summary>

정답: B. defaultPrim이 없으면 경로 없는 레퍼런스는 해석되지 않습니다.  
  
왜 그런가요?  
프림 경로를 생략했는데 대상에 defaultPrim이 없으면 레퍼런스는 해석되지 않고 컴포지션 오류(경고)가 기록되며, 그 프림에는 아무것도 합성되지 않습니다.  
  
기억 팁: 대표 출입문이 없으면 못 들어간다.  
  
다시 볼 곳: 레슨 「레퍼런스와 페이로드」 2단계 'defaultPrim이 없는 파일을 경로 없이 레퍼런스하면'

</details>

### Q-D2-164 · 2.4 · Intermediate · 적용 · doc-verified

You cannot edit a vendor's file that lacks a defaultPrim, but you still need its /Press prim. How should you reference it?

> defaultPrim이 없는 공급사 파일을 고칠 수 없지만 그 파일의 /Press 프림이 필요합니다. 어떻게 레퍼런스해야 합니까?

- **A.** Reference it as a payload instead / 대신 페이로드로 가져온다
  - [오답 · 함정: 페이로드] 페이로드도 대상 프림이 필요하다는 점은 같습니다. 정답의 근거: 프림 경로를 직접 적으면 해결됩니다.
- **B.** Rename press.usda to press.usdz / press.usda를 press.usdz로 이름 변경
  - [오답 · 함정: 포맷] 포맷이나 이름은 대상 프림 지정 문제를 풀지 않습니다. 정답의 근거: 프림 경로를 직접 적으면 해결됩니다.
- **C.** Add the path: @./press.usda@</Press> / 경로 추가: @./press.usda@</Press> ✅
  - [정답] 에셋 파일에 defaultPrim을 지정하거나, 레퍼런스에 프림 경로를 직접 적어 해결합니다.
- **D.** Sublayer the vendor file / 공급사 파일을 서브레이어한다
  - [오답 · 함정: 서브레이어] 서브레이어는 /Press를 원하는 경로로 가져오지 못합니다.

<details><summary>종합 해설</summary>

정답: C. 프림 경로를 직접 적으면 해결됩니다.  
  
왜 그런가요?  
에셋 파일에 defaultPrim을 지정하거나, 레퍼런스에 </Robot>처럼 프림 경로를 직접 적어 해결합니다. 파일을 고칠 수 없다면 경로를 적는 쪽입니다.  
  
기억 팁: 출입문이 없으면 방 번호를 적는다.  
  
다시 볼 곳: 레슨 「레퍼런스와 페이로드」 2단계 'defaultPrim이 없는 파일을 경로 없이 레퍼런스하면'

</details>

### Q-D2-165 · 2.4 · Intermediate · 적용 · doc-verified

A reviewer must open a 2,000-robot factory and inspect only Robot_07 in full detail. What is the right sequence?

> 리뷰어가 로봇 2,000대가 있는 공장을 열고 Robot_07만 자세히 봐야 합니다. 올바른 순서는 무엇입니까?

- **A.** Convert all payloads to references / 페이로드를 모두 레퍼런스로 바꾼다
  - [오답 · 함정: 레퍼런스화] 레퍼런스는 로드 제어가 없어 모두 로드됩니다. 정답의 근거: LoadNone으로 열고 필요한 것만 Load합니다.
- **B.** Open normally, then Unload the rest / 기본으로 연 뒤 나머지를 Unload
  - [오답 · 함정: 다 열고 내리기] 기본 열기는 모든 페이로드를 먼저 로드하므로 메모리를 한꺼번에 씁니다.
- **C.** Flatten the factory, then open / 공장을 평탄화한 뒤 연다
  - [오답 · 함정: 평탄화] 평탄화는 로드 제어를 없애 오히려 전부 싣습니다. 정답의 근거: LoadNone으로 열고 필요한 것만 Load합니다.
- **D.** LoadNone, then Load Robot_07 / LoadNone 후 필요한 것만 ✅
  - [정답] 페이로드를 로드하지 않고 연 뒤 stage.Load로 필요한 것만 로드하면 필요한 부분만 메모리에 올립니다.

<details><summary>종합 해설</summary>

정답: D. LoadNone으로 열고 필요한 것만 Load합니다.  
  
왜 그런가요?  
Usd.Stage.Open(path, Usd.Stage.LoadNone)은 페이로드를 로드하지 않고 엽니다. 이후 stage.Load('/Cell/Robot_07')로 필요한 것만 로드합니다.  
  
기억 팁: 빈 트럭으로 출발, 필요한 짐만 싣기.  
  
다시 볼 곳: 레슨 「레퍼런스와 페이로드」 4단계 '코드로 로드 제어하기'

</details>

### Q-D2-166 · 2.4 · Intermediate · 분석 · doc-verified

After stage.Unload('/Cell/Robot_07'), a script still finds /Cell/Robot_07 but not its heavy mesh child. Is this a bug?

> stage.Unload('/Cell/Robot_07') 후 스크립트가 /Cell/Robot_07은 찾지만 무거운 메시 자식은 찾지 못합니다. 버그입니까?

- **A.** Yes; the prim itself should vanish / 그렇다. 프림 자체도 사라져야 한다
  - [오답 · 함정: 프림 삭제] 페이로드를 가진 프림 자체는 남는 것이 정상입니다.
- **B.** No; only payload children disappear / 아니다. 페이로드 자식만 사라진다 ✅
  - [정답] 언로드하면 페이로드가 가져온 자식 프림만 사라지며 페이로드를 가진 프림 자체는 남습니다.
- **C.** Yes; Unload should delete the file / 그렇다. Unload는 파일을 지워야 한다
  - [오답 · 함정: 파일 삭제] Unload는 메모리에서 내릴 뿐 파일을 지우지 않습니다.
- **D.** No; Unload hides only materials / 아니다. Unload는 재질만 숨긴다
  - [오답 · 함정: 재질만] 재질이 아니라 페이로드가 가져온 자식 프림이 빠집니다.

<details><summary>종합 해설</summary>

정답: B. 언로드 후에도 페이로드를 가진 프림은 남습니다.  
  
왜 그런가요?  
stage.Unload(경로)로 다시 내리면 페이로드가 가져온 자식 프림만 사라지며 페이로드를 가진 프림 자체는 남습니다.  
  
기억 팁: 보관함은 닫아도 열쇠 고리는 남는다.  
  
다시 볼 곳: 레슨 「레퍼런스와 페이로드」 4단계 '코드로 로드 제어하기'

</details>

### Q-D2-167 · 2.4 · Intermediate · 적용 · doc-verified

With payloads unloaded, layout artists cannot tell which unit is a pump or a valve. What design change helps most?

> 페이로드를 언로드하면 레이아웃 아티스트가 어느 유닛이 펌프이고 밸브인지 알 수 없습니다. 가장 도움이 되는 설계 변경은 무엇입니까?

- **A.** Move everything inside the payload / 모든 것을 페이로드 안으로 옮긴다
  - [오답 · 함정: 전부 안] 식별 정보까지 안에 넣으면 언로드 시 정체를 알 수 없습니다.
- **B.** Keep name, kind, assetInfo outside / name·kind·assetInfo는 바깥에 ✅
  - [정답] 언로드해도 정체를 알 수 있도록 식별 정보는 페이로드 바깥에, 무거운 메시는 안에 둡니다.
- **C.** Always load every payload / 모든 페이로드를 항상 로드한다
  - [오답 · 함정: 항상 로드] 그러면 페이로드를 쓰는 이유가 사라집니다. 정답의 근거: 식별 정보는 바깥, 무거운 메시는 안입니다.
- **D.** Put the mesh in customData / 메시 데이터를 전부 customData에 넣는다
  - [오답 · 함정: customData] customData는 메시를 담는 곳이 아닙니다.

<details><summary>종합 해설</summary>

정답: B. 식별 정보는 바깥, 무거운 메시는 안입니다.  
  
왜 그런가요?  
페이로드를 언로드해도 '이것이 무엇인지' 알 수 있도록, 이름·kind·assetInfo·간단한 바운딩 정보 같은 식별 정보는 페이로드 '바깥'에 두고 무거운 메시는 '안'에 둡니다.  
  
기억 팁: 상자 겉에 이름표.  
  
다시 볼 곳: 레슨 「레퍼런스와 페이로드」 5단계 '설계 팁: 식별 정보는 바깥, 무거운 메시는 안'

</details>

### Q-D2-168 · 2.4 · Advanced · 분석 · 심화 · code-verified

A cell file payloads a heavy robot, and the stage is opened without loading payloads. What does this code print?

> 셀 파일이 무거운 로봇을 페이로드로 가져오고, 스테이지는 페이로드 없이 열립니다. 다음 코드는 무엇을 출력합니까?

```python
import os, tempfile
from pxr import Usd
work = tempfile.mkdtemp()
heavy_path = os.path.join(work, "robot_heavy.usda")
heavy = Usd.Stage.CreateNew(heavy_path)
heavy.DefinePrim("/Robot/HiResMesh")
heavy.SetDefaultPrim(heavy.GetPrimAtPath("/Robot"))
heavy.Save()
cell_path = os.path.join(work, "cell.usda")
cell = Usd.Stage.CreateNew(cell_path)
cell.DefinePrim("/Cell/Robot_07").GetPayloads().AddPayload(heavy_path)
cell.Save()
review = Usd.Stage.Open(cell_path, Usd.Stage.LoadNone)
holder = review.GetPrimAtPath("/Cell/Robot_07").IsValid()
before = review.GetPrimAtPath("/Cell/Robot_07/HiResMesh").IsValid()
review.Load("/Cell/Robot_07")
print(holder, before, review.GetPrimAtPath("/Cell/Robot_07/HiResMesh").IsValid())
```

- **A.** True False True ✅
  - [정답] LoadNone으로 열면 페이로드를 가진 프림은 있지만 그 안의 자식은 없고, stage.Load 후에는 자식이 나타납니다.
- **B.** False False True
  - [오답 · 함정: 프림 자체 없음] 페이로드를 가진 프림 자체는 로드 전에도 스테이지에 있습니다.
- **C.** True True True
  - [오답 · 함정: 기본 로드] LoadNone이므로 로드 전에는 페이로드 안의 자식이 보이지 않습니다.
- **D.** True False False
  - [오답 · 함정: Load 무시] stage.Load로 해당 경로의 페이로드가 로드되어 자식이 나타납니다.

<details><summary>종합 해설</summary>

정답: A. LoadNone이면 자식은 Load 후에 나타납니다.  
  
왜 그런가요?  
Usd.Stage.Open(path, Usd.Stage.LoadNone)은 페이로드를 로드하지 않고 엽니다. 로드하기 전에는 페이로드 안의 자식 프림이 스테이지에 보이지 않습니다.  
  
기억 팁: 보관함은 열쇠를 돌려야 열린다.  
  
다시 볼 곳: 레슨 「레퍼런스와 페이로드」 4단계 '코드로 로드 제어하기'

</details>

### Q-D2-169 · 2.4 · Advanced · 분석 · doc-verified

A manager proposes converting every reference in the studio, including tiny bolts and labels, into payloads 'for performance', and also expects this to fix broken absolute paths. What is the best assessment?

> 관리자가 작은 볼트와 라벨까지 스튜디오의 모든 레퍼런스를 '성능을 위해' 페이로드로 바꾸자고 하며, 이것으로 깨진 절대 경로도 해결될 것으로 기대합니다. 가장 알맞은 평가는 무엇입니까?

- **A.** Both goals are met by payloads / 두 목표 모두 페이로드로 달성된다
  - [오답 · 함정: 페이로드 만능] 모든 레퍼런스를 페이로드로 바꾸면 성능이 좋아진다는 생각은 오해입니다.
- **B.** Neither goal follows from that change / 두 목표 모두 그 변경으로 얻지 못한다 ✅
  - [정답] 작은 에셋은 레퍼런스로 충분하고, 페이로드는 깨진 절대 경로 같은 이식성 문제를 대신 해결해 주지 않습니다.
- **C.** Performance improves; paths are fixed later / 성능은 좋아지고 경로는 나중에 고쳐진다
  - [오답 · 함정: 자동 수정] 페이로드는 경로를 고치지 않습니다. 정답의 근거: 페이로드는 만능이 아닙니다.
- **D.** Paths are fixed; performance is unchanged / 경로는 고쳐지고 성능은 그대로다
  - [오답 · 함정: 경로 수정] 페이로드는 경로 문제를 풀지 않습니다. 정답의 근거: 페이로드는 만능이 아닙니다.

<details><summary>종합 해설</summary>

정답: B. 페이로드는 만능이 아닙니다.  
  
왜 그런가요?  
모든 레퍼런스를 페이로드로 바꿀 필요는 없습니다. 작은 에셋은 레퍼런스로 충분합니다. 또 페이로드는 로딩 제어 수단일 뿐, 깨진 절대 경로 같은 이식성 문제나 로드 정책 결정을 대신해 주지 않습니다.  
  
기억 팁: 페이로드 = 로드 스위치, 수리 도구 아님.  
  
다시 볼 곳: 레슨 「레퍼런스와 페이로드」 6단계 '주의: 페이로드는 만능이 아니다'

</details>

### Q-D2-170 · 2.4 · Beginner · 기억 · doc-verified

What does the term 'working set' mean when discussing payloads?

> 페이로드를 다룰 때 'working set'이라는 용어는 무엇을 뜻합니까?

- **A.** Every file stored on the server / 서버에 저장된 모든 파일
  - [오답 · 함정: 전체 파일] 저장된 전체가 아니라 지금 메모리에 올라온 범위입니다.
- **B.** Scene data now loaded in memory / 지금 로드된 데이터 범위 ✅
  - [정답] Working set은 현재 로드되어 메모리에 있는 씬 데이터 범위입니다. 페이로드로 이 범위를 조절합니다.
- **C.** The team members editing a shot / 샷을 편집하는 팀원들
  - [오답 · 함정: 사람] 사람 집단을 뜻하지 않습니다. 정답의 근거: working set = 지금 로드된 범위입니다.
- **D.** The list of variant selections / 배리언트 선택 목록
  - [오답 · 함정: 배리언트] 배리언트 선택과는 별개의 개념입니다. 정답의 근거: working set = 지금 로드된 범위입니다.

<details><summary>종합 해설</summary>

정답: B. working set = 지금 로드된 범위입니다.  
  
왜 그런가요?  
Working set은 현재 로드되어 메모리에 있는 씬 데이터 범위입니다. 페이로드를 쓰면 거대한 씬에서 필요한 부분만 메모리에 올릴 수 있습니다.  
  
기억 팁: 작업대 위에 올린 것만.  
  
다시 볼 곳: 레슨 「레퍼런스와 페이로드」 3단계 '페이로드: 로드 제어가 가능한 레퍼런스', 핵심 용어

</details>

### Q-D2-171 · 2.4 · Beginner · 기억 · doc-verified

What are the two load policies used when opening a stage with payloads?

> 페이로드가 있는 스테이지를 열 때 쓰는 두 가지 로드 정책은 무엇입니까?

- **A.** LoadAll and LoadNone / LoadAll과 LoadNone ✅
  - [정답] Load policy는 스테이지를 열 때 페이로드 로드 여부를 정하며 LoadAll과 LoadNone이 있습니다.
- **B.** LoadFast and LoadSlow / LoadFast와 LoadSlow
  - [오답 · 함정: 속도] 속도로 나뉜 정책 이름은 없습니다. 정답의 근거: 로드 정책은 LoadAll / LoadNone입니다.
- **C.** LoadText and LoadBinary / LoadText와 LoadBinary
  - [오답 · 함정: 포맷] 포맷별 로드 정책이 아닙니다. 정답의 근거: 로드 정책은 LoadAll / LoadNone입니다.
- **D.** LoadLocal and LoadRemote / LoadLocal과 LoadRemote
  - [오답 · 함정: 위치] 파일 위치에 따른 정책이 아닙니다. 정답의 근거: 로드 정책은 LoadAll / LoadNone입니다.

<details><summary>종합 해설</summary>

정답: A. 로드 정책은 LoadAll / LoadNone입니다.  
  
왜 그런가요?  
Load policy는 스테이지를 열 때 페이로드 로드 여부(LoadAll / LoadNone)입니다. 기본은 모두 로드입니다.  
  
기억 팁: All 또는 None.  
  
다시 볼 곳: 레슨 「레퍼런스와 페이로드」 핵심 용어

</details>

### Q-D2-172 · 2.4 · Beginner · 이해 · doc-verified

A layer defines /Library/Sign and another prim in the same layer stack references it. What is this called?

> 레이어가 /Library/Sign을 정의하고 같은 레이어 스택의 다른 프림이 그것을 레퍼런스합니다. 이것을 무엇이라고 합니까?

- **A.** An internal reference / 내부 레퍼런스 ✅
  - [정답] Internal reference는 같은 레이어 스택 안의 프림을 레퍼런스하는 것입니다.
- **B.** A payload reference / 페이로드 아크
  - [오답 · 함정: 페이로드] 페이로드는 로드 제어가 되는 레퍼런스입니다. 같은 스택 안인지와는 다른 이야기입니다.
- **C.** A sublayer stack / 서브레이어 스택
  - [오답 · 함정: 서브레이어] 서브레이어는 레이어 전체를 쌓는 방식입니다. 정답의 근거: 같은 스택 안 레퍼런스 = 내부 레퍼런스입니다.
- **D.** A relationship target / 릴레이션십
  - [오답 · 함정: rel] 릴레이션십은 대상을 가리킬 뿐 합성하지 않습니다. 정답의 근거: 같은 스택 안 레퍼런스 = 내부 레퍼런스입니다.

<details><summary>종합 해설</summary>

정답: A. 같은 스택 안 레퍼런스 = 내부 레퍼런스입니다.  
  
왜 그런가요?  
Internal reference는 같은 레이어 스택 안의 프림을 레퍼런스하는 것입니다. 레퍼런스는 다른 레이어의 프림(또는 같은 레이어 내부 프림)을 지정한 위치로 가져와 합성합니다.  
  
기억 팁: 같은 집 안에서 가져오기.  
  
다시 볼 곳: 레슨 「레퍼런스와 페이로드」 1단계 '레퍼런스: 프림을 지정한 위치로 가져오기', 핵심 용어

</details>

### Q-D2-173 · 2.4 · Beginner · 이해 · doc-verified

A store layout references shelf.usda</Shelf> at /Store/Aisle3/Shelf. Where does the shelf's content appear?

> 매장 레이아웃이 /Store/Aisle3/Shelf에서 shelf.usda</Shelf>를 레퍼런스합니다. 선반 내용은 어디에 나타납니까?

- **A.** At the stage root, renamed / 이름이 바뀐 채 스테이지 루트
  - [오답 · 함정: 루트] 루트로 올라가지 않습니다. 정답의 근거: 레퍼런스는 지정한 위치로 가져옵니다.
- **B.** At /Shelf, its original path / 원래 경로인 /Shelf 그대로
  - [오답 · 함정: 원래 경로] 원래 경로가 아니라 레퍼런스를 적은 위치로 가져옵니다.
- **C.** Under /Store/Aisle3/Shelf / /Store/Aisle3/Shelf 아래 ✅
  - [정답] 레퍼런스는 대상 프림을 지정한 위치로 가져와 합성하므로 레퍼런스를 가진 프림 아래에 나타납니다.
- **D.** Nowhere until it is loaded / 로드하기 전엔 스테이지 어디에도 없다
  - [오답 · 함정: 로드 필요] 로드 제어는 페이로드의 특징입니다. 레퍼런스는 바로 합성됩니다.

<details><summary>종합 해설</summary>

정답: C. 레퍼런스는 지정한 위치로 가져옵니다.  
  
왜 그런가요?  
레퍼런스(Reference)는 다른 레이어의 프림(또는 같은 레이어 내부 프림)을 지정한 위치로 가져와 합성합니다.  
  
기억 팁: 책을 내 책상으로.  
  
다시 볼 곳: 레슨 「레퍼런스와 페이로드」 1단계 '레퍼런스: 프림을 지정한 위치로 가져오기'

</details>

### Q-D2-174 · 2.4 · Beginner · 기억 · doc-verified

In exam English, what does 'unresolved reference' describe?

> 시험 영어에서 'unresolved reference'는 무엇을 설명합니까?

- **A.** A reference stronger than local / 로컬보다 강한 레퍼런스
  - [오답 · 함정: 강도] 강도와 관계없습니다. 정답의 근거: unresolved = 대상을 찾지 못함입니다.
- **B.** A reference that is not yet saved / 아직 저장되지 않은 레퍼런스
  - [오답 · 함정: 미저장] 저장 여부와 관계없습니다. 대상을 찾았는지가 기준입니다.
- **C.** A reference whose target is missing / 대상을 찾지 못한 레퍼런스 ✅
  - [정답] unresolved reference는 대상을 찾지 못해 해석되지 않은 레퍼런스입니다.
- **D.** A reference written as text / 텍스트로 적은 레퍼런스
  - [오답 · 함정: 포맷] 포맷과 관계없습니다. 정답의 근거: unresolved = 대상을 찾지 못함입니다.

<details><summary>종합 해설</summary>

정답: C. unresolved = 대상을 찾지 못함입니다.  
  
왜 그런가요?  
unresolved reference는 해석되지 않은 레퍼런스(대상을 찾지 못함)입니다. 경로 없는 레퍼런스에서 defaultPrim이 없을 때가 대표 예입니다.  
  
기억 팁: 주소 불명 택배.  
  
다시 볼 곳: 레슨 「레퍼런스와 페이로드」 시험 영어

</details>

### Q-D2-175 · 2.4 · Intermediate · 적용 · doc-verified

A scene uses 300 tiny warning labels. A colleague wants to make each one a payload. What is the better choice?

> 장면에 작은 경고 라벨 300개가 쓰입니다. 동료가 각각을 페이로드로 만들자고 합니다. 더 나은 선택은 무엇입니까?

- **A.** Flatten all labels into one / 라벨을 하나로 평탄화
  - [오답 · 함정: 평탄화] 평탄화하면 재사용과 수정 전파가 사라집니다. 정답의 근거: 작은 에셋은 레퍼런스로 충분합니다.
- **B.** Make them payloads for speed / 속도를 위해 페이로드로
  - [오답 · 함정: 페이로드 만능] 작은 에셋을 페이로드로 바꾼다고 성능이 좋아지지 않습니다.
- **C.** Sublayer each label file / 라벨 파일마다 서브레이어
  - [오답 · 함정: 서브레이어] 서브레이어로는 라벨을 여러 위치에 놓을 수 없습니다.
- **D.** Plain references suffice / 레퍼런스로 충분하다 ✅
  - [정답] 모든 레퍼런스를 페이로드로 바꿀 필요는 없으며, 작은 에셋은 레퍼런스로 충분합니다.

<details><summary>종합 해설</summary>

정답: D. 작은 에셋은 레퍼런스로 충분합니다.  
  
왜 그런가요?  
모든 레퍼런스를 페이로드로 바꿀 필요는 없습니다. 작은 에셋은 레퍼런스로 충분합니다.  
  
기억 팁: 가벼운 건 바로 꺼내 두기.  
  
다시 볼 곳: 레슨 「레퍼런스와 페이로드」 6단계 '주의: 페이로드는 만능이 아니다'

</details>

### Q-D2-176 · 2.4 · Intermediate · 분석 · doc-verified

After moving a project to a new server, payloads point to old absolute paths and fail. A lead says 'payloads will sort this out because they load lazily'. What is correct?

> 프로젝트를 새 서버로 옮긴 뒤 페이로드가 옛 절대 경로를 가리켜 실패합니다. 리드가 '페이로드는 나중에 로드되니 알아서 해결될 것'이라고 합니다. 맞는 것은 무엇입니까?

- **A.** LoadNone makes the paths valid / LoadNone이 경로를 유효하게 만든다
  - [오답 · 함정: 정책 변경] 로드 정책은 경로 유효성과 관계없습니다. 정답의 근거: 경로 문제는 페이로드와 별개로 고칩니다.
- **B.** Correct; lazy loading repairs paths / 맞다. 지연 로드가 경로를 고친다
  - [오답 · 함정: 자동 복구] 로드 시점을 늦춰도 잘못된 경로는 그대로입니다. 정답의 근거: 경로 문제는 페이로드와 별개로 고칩니다.
- **C.** Converting to references fixes it / 레퍼런스로 바꾸면 해결된다
  - [오답 · 함정: 아크 변경] 레퍼런스도 같은 경로 문제를 겪습니다. 정답의 근거: 경로 문제는 페이로드와 별개로 고칩니다.
- **D.** Paths must be fixed separately / 경로는 따로 고쳐야 한다 ✅
  - [정답] 페이로드는 로딩 제어 수단일 뿐, 깨진 절대 경로 같은 이식성 문제를 대신 해결해 주지 않습니다.

<details><summary>종합 해설</summary>

정답: D. 경로 문제는 페이로드와 별개로 고칩니다.  
  
왜 그런가요?  
페이로드는 로딩 제어 수단일 뿐, 깨진 절대 경로 같은 이식성 문제나 로드 정책 결정을 대신해 주지 않습니다.  
  
기억 팁: 보관함 열쇠가 있어도 주소가 틀리면 못 간다.  
  
다시 볼 곳: 레슨 「레퍼런스와 페이로드」 6단계 '주의: 페이로드는 만능이 아니다'

</details>

### Q-D2-177 · 2.4 · Intermediate · 적용 · doc-verified

A layout artist needs approximate sizes of machines while their payloads are unloaded, to avoid collisions in planning. What should the asset provide outside the payload?

> 레이아웃 아티스트가 계획 중 충돌을 피하려고 페이로드가 언로드된 상태에서도 기계의 대략적 크기를 알아야 합니다. 에셋은 페이로드 바깥에 무엇을 두어야 합니까?

- **A.** All texture files / 모든 텍스처 파일
  - [오답 · 함정: 텍스처 바깥] 무거운 데이터는 안에 두어야 언로드의 이점이 있습니다.
- **B.** The full high-res mesh / 고해상도 메시 전체
  - [오답 · 함정: 메시 바깥] 무거운 메시는 페이로드 안에 둡니다. 정답의 근거: 바운딩 같은 가벼운 정보는 바깥에 둡니다.
- **C.** Simple bounding information / 간단한 바운딩 정보 ✅
  - [정답] 이름·kind·assetInfo·간단한 바운딩 정보 같은 식별 정보는 페이로드 바깥에 둡니다.
- **D.** Nothing; sizes need loading / 없음. 크기는 로드해야 안다
  - [오답 · 함정: 전부 안] 식별 정보까지 안에 넣으면 언로드 시 정체와 크기를 알 수 없습니다.

<details><summary>종합 해설</summary>

정답: C. 바운딩 같은 가벼운 정보는 바깥에 둡니다.  
  
왜 그런가요?  
페이로드를 언로드해도 '이것이 무엇인지' 알 수 있도록, 이름·kind·assetInfo·간단한 바운딩 정보 같은 식별 정보는 페이로드 '바깥'에 두고 무거운 메시는 '안'에 둡니다.  
  
기억 팁: 상자 겉에 크기 표시.  
  
다시 볼 곳: 레슨 「레퍼런스와 페이로드」 5단계 '설계 팁: 식별 정보는 바깥, 무거운 메시는 안'

</details>

### Q-D2-178 · 2.4 · Intermediate · 분석 · doc-verified

A team switched a script from Usd.Stage.Open(path) to Usd.Stage.Open(path, Usd.Stage.LoadNone), and now its mesh checks report 'no meshes'. What is the most likely cause?

> 팀이 스크립트를 Usd.Stage.Open(path)에서 Usd.Stage.Open(path, Usd.Stage.LoadNone)으로 바꾸자 메시 검사가 '메시 없음'을 보고합니다. 가장 가능성 높은 원인은 무엇입니까?

- **A.** Meshes moved to the session layer / 메시가 세션 레이어로 옮겨졌다
  - [오답 · 함정: 세션] 세션 레이어와 관계없습니다. 정답의 근거: LoadNone이면 페이로드 안은 Load 전까지 보이지 않습니다.
- **B.** LoadNone deletes meshes from files / LoadNone이 파일에서 메시를 지운다
  - [오답 · 함정: 삭제] 로드 정책은 파일을 수정하지 않습니다. 정답의 근거: LoadNone이면 페이로드 안은 Load 전까지 보이지 않습니다.
- **C.** Meshes in payloads aren't loaded yet / 페이로드 안 메시가 아직 미로드 ✅
  - [정답] LoadNone으로 열면 페이로드 안의 자식 프림이 로드 전에는 스테이지에 보이지 않습니다.
- **D.** LoadNone converts meshes to points / LoadNone이 메시를 포인트로 바꾼다
  - [오답 · 함정: 변환] 로드 정책은 데이터 형식을 바꾸지 않습니다. 정답의 근거: LoadNone이면 페이로드 안은 Load 전까지 보이지 않습니다.

<details><summary>종합 해설</summary>

정답: C. LoadNone이면 페이로드 안은 Load 전까지 보이지 않습니다.  
  
왜 그런가요?  
Usd.Stage.Open(path, Usd.Stage.LoadNone)은 페이로드를 로드하지 않고 엽니다. 로드하기 전에는 페이로드 안의 자식 프림이 스테이지에 보이지 않습니다.  
  
기억 팁: 열쇠를 안 돌렸으니 상자 속은 안 보인다.  
  
다시 볼 곳: 레슨 「레퍼런스와 페이로드」 4단계 '코드로 로드 제어하기'

</details>

### Q-D2-179 · 2.4 · Beginner · 이해 · doc-verified

Which statement correctly compares references and payloads?

> 레퍼런스와 페이로드를 올바르게 비교한 설명은 무엇입니까?

- **A.** Both compose; payloads add load control / 둘 다 합성, 페이로드는 로드 제어 추가 ✅
  - [정답] 레퍼런스는 프림을 가져와 합성하고, 페이로드는 로드 제어가 가능한 레퍼런스입니다.
- **B.** Only references can use defaultPrim / 레퍼런스만 defaultPrim을 쓴다
  - [오답 · 함정: defaultPrim] defaultPrim은 경로 없이 레퍼런스/페이로드할 때 모두 사용됩니다.
- **C.** Payloads are stronger than references / 페이로드가 레퍼런스보다 강하다
  - [오답 · 함정: 강도] 강도 순서에서 페이로드는 레퍼런스보다 약합니다. 정답의 근거: 페이로드 = 로드 제어가 되는 레퍼런스입니다.
- **D.** References load only on request / 레퍼런스는 요청할 때만 로드된다
  - [오답 · 함정: 역할 뒤바뀜] 로드 제어는 페이로드의 특징입니다. 정답의 근거: 페이로드 = 로드 제어가 되는 레퍼런스입니다.

<details><summary>종합 해설</summary>

정답: A. 페이로드 = 로드 제어가 되는 레퍼런스입니다.  
  
왜 그런가요?  
페이로드는 '로드 제어가 가능한 레퍼런스'로, 열 때 불러올지 말지 정할 수 있습니다. defaultPrim은 프림 경로 없이 레퍼런스/페이로드할 때 사용되는 대상입니다.  
  
기억 팁: 같은 가져오기, 스위치 하나 더.  
  
다시 볼 곳: 레슨 「레퍼런스와 페이로드」 3단계 '페이로드: 로드 제어가 가능한 레퍼런스', 핵심 용어

</details>

### Q-D2-180 · 2.4 · Advanced · 분석 · 심화 · code-verified

A reviewer loads a robot's payload, inspects it, then unloads it. What does this code print?

> 리뷰어가 로봇 페이로드를 로드해 살펴본 뒤 언로드합니다. 다음 코드는 무엇을 출력합니까?

```python
import os, tempfile
from pxr import Usd
folder = tempfile.mkdtemp()
detail = os.path.join(folder, "agv_detail.usda")
d = Usd.Stage.CreateNew(detail)
d.DefinePrim("/AGV/Chassis")
d.SetDefaultPrim(d.GetPrimAtPath("/AGV"))
d.Save()
floor_file = os.path.join(folder, "floor.usda")
f = Usd.Stage.CreateNew(floor_file)
f.DefinePrim("/Floor/AGV_3").GetPayloads().AddPayload(detail)
f.Save()
floor = Usd.Stage.Open(floor_file)
floor.Unload("/Floor/AGV_3")
print(floor.GetPrimAtPath("/Floor/AGV_3").IsValid(), floor.GetPrimAtPath("/Floor/AGV_3/Chassis").IsValid())
```

- **A.** True False ✅
  - [정답] 언로드하면 페이로드가 가져온 자식 프림만 사라지고, 페이로드를 가진 프림 자체는 남습니다.
- **B.** False False
  - [오답 · 함정: 프림 삭제] 페이로드를 가진 프림 자체는 언로드 후에도 남습니다.
- **C.** True True
  - [오답 · 함정: Unload 무시] Unload로 페이로드가 가져온 자식은 사라집니다.
- **D.** False True
  - [오답 · 함정: 정반대] 남는 쪽과 사라지는 쪽이 뒤바뀌었습니다. 정답의 근거: 언로드는 페이로드 자식만 내립니다.

<details><summary>종합 해설</summary>

정답: A. 언로드는 페이로드 자식만 내립니다.  
  
왜 그런가요?  
stage.Unload(경로)로 다시 내리면 페이로드가 가져온 자식 프림만 사라지며 페이로드를 가진 프림 자체는 남습니다.  
  
기억 팁: 보관함 문을 닫아도 보관함 이름표는 남는다.  
  
다시 볼 곳: 레슨 「레퍼런스와 페이로드」 4단계 '코드로 로드 제어하기'

</details>

### Q-D2-181 · 2.4 · Advanced · 분석 · 심화 · code-verified

A vendor file has no defaultPrim, so the shot references it two ways. What does this code print?

> 공급사 파일에 defaultPrim이 없어 샷이 두 가지 방식으로 레퍼런스합니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
vendor = Sdf.Layer.CreateAnonymous()
vs = Usd.Stage.Open(vendor)
vs.DefinePrim("/Press").CreateAttribute("stations", Sdf.ValueTypeNames.Int).Set(4)
vs.DefinePrim("/Spare")
shot = Usd.Stage.CreateInMemory()
loose = shot.DefinePrim("/Line/PressA")
loose.GetReferences().AddReference(vendor.identifier)
exact = shot.DefinePrim("/Line/PressB")
exact.GetReferences().AddReference(vendor.identifier, "/Press")
print(loose.GetAttribute("stations").IsValid(), exact.GetAttribute("stations").Get())
```

- **A.** True None
  - [오답 · 함정: 정반대] 두 방식의 결과가 뒤바뀌었습니다. 정답의 근거: defaultPrim이 없으면 프림 경로를 직접 적어야 합니다.
- **B.** True 4
  - [오답 · 함정: 첫 프림 추정] defaultPrim이 없으면 경로 없는 레퍼런스는 아무것도 합성하지 않습니다.
- **C.** False None
  - [오답 · 함정: 경로 무시] 프림 경로를 직접 적으면 defaultPrim 없이도 해석됩니다.
- **D.** False 4 ✅
  - [정답] 경로 없는 레퍼런스는 대상을 정할 수 없어 해석되지 않고, 프림 경로를 직접 적은 레퍼런스는 /Press의 값 4를 가져옵니다.

<details><summary>종합 해설</summary>

정답: D. defaultPrim이 없으면 프림 경로를 직접 적어야 합니다.  
  
왜 그런가요?  
프림 경로를 생략했는데 defaultPrim이 없으면 레퍼런스는 해석되지 않습니다. 에셋 파일에 defaultPrim을 지정하거나, 레퍼런스에 </Robot>처럼 프림 경로를 직접 적어 해결합니다.  
  
기억 팁: 출입문이 없으면 방 번호로.  
  
다시 볼 곳: 레슨 「레퍼런스와 페이로드」 2단계 'defaultPrim이 없는 파일을 경로 없이 레퍼런스하면'

</details>

### Q-D2-182 · 2.4 · Advanced · 분석 · doc-verified

A team packs a pump's name, kind, assetInfo, and mesh all inside one payload. In a LoadNone review session, planners see only unnamed empty prims. Which redesign best fixes this while keeping memory low?

> 팀이 펌프의 이름·kind·assetInfo·메시를 모두 페이로드 하나 안에 넣었습니다. LoadNone 리뷰 세션에서 플래너에게는 이름 없는 빈 프림만 보입니다. 메모리를 낮게 유지하면서 가장 잘 고치는 재설계는 무엇입니까?

- **A.** Store identity data in the mesh file name / 식별 정보를 메시 파일 이름에 담는다
  - [오답 · 함정: 파일 이름] 파일 이름은 툴이 kind나 assetInfo로 읽는 정보가 아닙니다.
- **B.** Switch the session to LoadAll / 세션을 LoadAll로 바꾼다
  - [오답 · 함정: 전부 로드] 정체는 보이지만 모든 메시가 메모리에 올라가 목적과 어긋납니다.
- **C.** Replace the payload with a reference / 페이로드를 레퍼런스로 바꾼다
  - [오답 · 함정: 레퍼런스화] 레퍼런스는 항상 합성되어 메모리를 줄이지 못합니다.
- **D.** Move identity data out; keep mesh inside / 식별 정보는 밖으로, 메시는 안에 ✅
  - [정답] 식별 정보는 페이로드 바깥에 두고 무거운 메시는 안에 두면, 언로드해도 정체를 알 수 있고 메모리도 아낍니다.

<details><summary>종합 해설</summary>

정답: D. 식별 정보는 바깥, 무거운 메시는 안입니다.  
  
왜 그런가요?  
식별 정보까지 페이로드 안에 넣으면 언로드 시 정체를 알 수 없습니다. 이름·kind·assetInfo·간단한 바운딩 정보는 페이로드 '바깥'에 두고 무거운 메시는 '안'에 둡니다.  
  
기억 팁: 상자 겉 이름표, 속은 무거운 짐.  
  
다시 볼 곳: 레슨 「레퍼런스와 페이로드」 5단계 '설계 팁: 식별 정보는 바깥, 무거운 메시는 안'

</details>

### Q-D2-183 · 2.5 · Beginner · 이해 · doc-verified

A new lighting artist asks how they should work so they never break the asset team's files. Which working style answers that?

> 새 조명 아티스트가 에셋 팀 파일을 절대 망가뜨리지 않으려면 어떻게 일해야 하는지 묻습니다. 이에 답하는 작업 방식은 무엇입니까?

- **A.** Never deleting any file from disk / 디스크에서 파일을 절대 지우지 않음
  - [오답 · 함정: 삭제 금지] 파일 삭제 여부가 아니라 원본을 고치지 않는 작업 방식입니다.
- **B.** Only your opinions, in your layer / 내 레이어에 내 오피니언만 작성 ✅
  - [정답] 비파괴 협업은 남의 원본 파일을 직접 고치지 않고, 내 레이어에 내 오피니언만 작성하는 방식입니다.
- **C.** Locking every file while editing / 편집 중 모든 파일을 잠금
  - [오답 · 함정: 잠금] 잠금이 아니라 레이어를 나눠 쓰는 방식입니다. 정답의 근거: 내 레이어에 내 오피니언만 씁니다.
- **D.** Saving every edit as a new copy / 편집마다 새 사본으로 저장
  - [오답 · 함정: 사본] 사본을 만드는 방식이 아닙니다. 원본 위에 오피니언을 얹습니다.

<details><summary>종합 해설</summary>

정답: B. 내 레이어에 내 오피니언만 씁니다.  
  
왜 그런가요?  
비파괴 협업이란 '남의 원본 파일을 직접 고치지 않고, 내 레이어에 내 오피니언만 작성하는 방식'입니다.  
  
기억 팁: 원문 대신 포스트잇.  
  
다시 볼 곳: 레슨 「비파괴 협업」 1단계 '비파괴 협업이란'

</details>

### Q-D2-184 · 2.5 · Beginner · 기억 · doc-verified

What does the over specifier do?

> over 지정자는 무엇을 합니까?

- **A.** Replaces the whole source file / 원본 파일 전체를 대체한다
  - [오답 · 함정: 전체 대체] over는 필요한 부분만 덧붙입니다. 정답의 근거: over = 오피니언만 덧붙이는 지정자입니다.
- **B.** Deletes the prim from the source / 원본에서 프림을 지운다
  - [오답 · 함정: 삭제] over는 아무것도 지우지 않습니다. 정답의 근거: over = 오피니언만 덧붙이는 지정자입니다.
- **C.** Creates a class for inheritance / 인헤릿용 클래스를 만든다
  - [오답 · 함정: class] 클래스는 class 지정자로 만듭니다. 정답의 근거: over = 오피니언만 덧붙이는 지정자입니다.
- **D.** Adds opinions, defines no prim / 정의 없이 오피니언만 추가 ✅
  - [정답] over는 프림을 새로 정의하지 않고 기존 프림에 오피니언만 덧붙이는 지정자입니다.

<details><summary>종합 해설</summary>

정답: D. over = 오피니언만 덧붙이는 지정자입니다.  
  
왜 그런가요?  
over는 프림을 새로 정의하지 않고 기존 프림에 오피니언만 덧붙이는 지정자입니다. 희소 오버라이드에 씁니다.  
  
기억 팁: over = 포스트잇.  
  
다시 볼 곳: 레슨 「비파괴 협업」 핵심 용어

</details>

### Q-D2-185 · 2.5 · Beginner · 이해 · doc-verified

A layout artist must move Robot_01 in a shot. What is the non-destructive way to do it?

> 레이아웃 아티스트가 샷에서 Robot_01을 옮겨야 합니다. 비파괴적인 방법은 무엇입니까?

- **A.** Copy the asset and move the copy / 에셋을 복사해 사본을 옮긴다
  - [오답 · 함정: 사본] 사본은 원본 업데이트를 받지 못합니다. 정답의 근거: 자기 레이어에 over로 필요한 부분만 씁니다.
- **B.** Edit the robot asset file directly / 로봇 에셋의 원본 파일을 직접 고친다
  - [오답 · 함정: 원본 수정] 원본 에셋 파일을 직접 수정하는 것은 흔한 실수입니다.
- **C.** An over in layout.usda for position / layout.usda에 위치만 over ✅
  - [정답] 에셋 파일을 열어 수정하는 대신 layout.usda에 over로 필요한 부분만 작성합니다.
- **D.** Flatten the shot, then edit / 샷을 평탄화한 뒤 고친다
  - [오답 · 함정: 평탄화] 평탄화하면 레이어 구분이 사라져 협업 구조가 깨집니다.

<details><summary>종합 해설</summary>

정답: C. 자기 레이어에 over로 필요한 부분만 씁니다.  
  
왜 그런가요?  
레이아웃 팀이 로봇 위치를 바꿀 때 에셋 파일을 열어 수정하는 대신, layout.usda에 over "Robot_01" { 위치 } 처럼 '필요한 부분만' 작성합니다.  
  
기억 팁: 바꿀 부분에만 포스트잇.  
  
다시 볼 곳: 레슨 「비파괴 협업」 2단계 '희소(sparse) 오버라이드'

</details>

### Q-D2-186 · 2.5 · Beginner · 기억 · doc-verified

Which call decides which layer receives the opinions a script writes?

> 스크립트가 쓰는 오피니언이 어느 레이어에 기록될지 정하는 호출은 무엇입니까?

- **A.** stage.SetEditTarget(layer) ✅
  - [정답] stage.SetEditTarget(layer)로 내가 쓰는 오피니언이 어느 레이어에 기록될지 정합니다.
- **B.** stage.SetDefaultPrim(prim)
  - [오답 · 함정: defaultPrim] defaultPrim은 레퍼런스 대상 지정입니다. 기록 레이어와 관계없습니다.
- **C.** layer.Save()
  - [오답 · 함정: 저장] 저장은 기록 위치를 정하지 않습니다. 정답의 근거: 기록 레이어는 SetEditTarget으로 정합니다.
- **D.** stage.Flatten()
  - [오답 · 함정: 평탄화] 평탄화는 결과를 한 레이어로 굽습니다. 정답의 근거: 기록 레이어는 SetEditTarget으로 정합니다.

<details><summary>종합 해설</summary>

정답: A. 기록 레이어는 SetEditTarget으로 정합니다.  
  
왜 그런가요?  
Python API에서는 stage.SetEditTarget(layer)로 내가 쓰는 오피니언이 어느 레이어에 기록될지 정합니다.  
  
기억 팁: edit target = 펜을 댈 종이.  
  
다시 볼 곳: 레슨 「비파괴 협업」 3단계 '편집 대상(Edit Target) 정하기'

</details>

### Q-D2-187 · 2.5 · Beginner · 이해 · doc-verified

An asset update changes a robot's mesh, while the layout layer only overrides its position with an over. What does the shot show after the update?

> 에셋 업데이트로 로봇 메시가 바뀌고, 레이아웃 레이어는 over로 위치만 덮어씁니다. 업데이트 후 샷에는 무엇이 보입니까?

- **A.** Old mesh at the overridden position / 덮어쓴 위치에 옛 메시
  - [오답 · 함정: 업데이트 차단] 희소 오버라이드는 바꾸지 않은 부분의 업데이트를 막지 않습니다.
- **B.** New mesh at the overridden position / 덮어쓴 위치에 새 메시 ✅
  - [정답] 희소 오버라이드는 원본이 업데이트되어도 바뀐 부분만 유지하므로, 새 메시와 레이아웃의 위치가 함께 보입니다.
- **C.** New mesh at the original position / 원래 위치에 새 메시
  - [오답 · 함정: 오버라이드 소실] 레이아웃의 위치 오버라이드는 그대로 유지됩니다.
- **D.** An error until layout is redone / 레이아웃을 다시 할 때까지 오류
  - [오답 · 함정: 오류] 희소 오버라이드는 원본 업데이트와 충돌하지 않습니다. 정답의 근거: 희소 오버라이드는 바꾼 부분만 유지합니다.

<details><summary>종합 해설</summary>

정답: B. 희소 오버라이드는 바꾼 부분만 유지합니다.  
  
왜 그런가요?  
희소(sparse) 오버라이드는 원본이 업데이트되어도 바뀐 부분만 유지됩니다. 나머지는 원본의 새 내용을 따릅니다.  
  
기억 팁: 원문이 바뀌어도 포스트잇은 그 자리.  
  
다시 볼 곳: 레슨 「비파괴 협업」 2단계 '희소(sparse) 오버라이드'

</details>

### Q-D2-188 · 2.5 · Intermediate · 분석 · doc-verified

Layout and lighting both authored different colors for the same prim. The stage shows lighting's color because its layer is stronger. Has the conflict been resolved?

> 레이아웃과 조명이 같은 프림에 서로 다른 색을 작성했습니다. 조명 레이어가 더 강해서 스테이지에는 조명 쪽 색이 보입니다. 충돌이 해결된 것입니까?

- **A.** No; teams must agree on intent / 아니다. 팀이 의도를 합의해야 한다 ✅
  - [정답] 컴포지션은 강도 규칙에 따라 하나를 선택할 뿐 어느 쪽이 의도된 값인지 판단하지 않습니다.
- **B.** Yes; strength picks the intended value / 그렇다. 강도가 의도된 값을 고른다
  - [오답 · 함정: 강도 = 의도] 강도 규칙이 '올바른' 의도를 자동으로 결정한다는 것은 오해입니다.
- **C.** Yes; both files are preserved / 그렇다. 두 파일이 모두 보존된다
  - [오답 · 함정: 보존 = 해결] 두 파일을 보존했다고 충돌이 해결된 것은 아닙니다.
- **D.** No; USD averages the two colors / 아니다. USD가 두 색을 평균 낸다
  - [오답 · 함정: 평균] USD는 값을 평균 내지 않습니다. 정답의 근거: 강도는 선택일 뿐, 의도는 팀이 정합니다.

<details><summary>종합 해설</summary>

정답: A. 강도는 선택일 뿐, 의도는 팀이 정합니다.  
  
왜 그런가요?  
두 팀이 같은 값을 서로 다르게 작성했을 때, 컴포지션은 강도 규칙에 따라 하나를 '선택'할 뿐 어느 쪽이 '의도된' 값인지 판단하지 않습니다. 소유권과 의도를 팀 간에 합의해야 합니다.  
  
기억 팁: 포스트잇 두 장, 결정은 사람이.  
  
다시 볼 곳: 레슨 「비파괴 협업」 4단계 '한계: 컴포지션은 의도를 모른다'

</details>

### Q-D2-189 · 2.5 · Intermediate · 분석 · doc-verified

A script meant to write a fix into fix.usda left the edit target on a weaker layer. What symptom will the team most likely see?

> fix.usda에 수정을 쓰려던 스크립트가 편집 대상을 더 약한 레이어에 둔 채 실행했습니다. 팀이 가장 보게 될 증상은 무엇입니까?

- **A.** fix.usda is deleted / fix.usda가 삭제된다
  - [오답 · 함정: 삭제] 편집 대상 지정은 파일을 지우지 않습니다. 정답의 근거: 약한 레이어에 쓰면 결과가 가려집니다.
- **B.** The fix shows twice / 수정이 두 번 보인다
  - [오답 · 함정: 중복] 한 오피니언이 두 번 보이지 않습니다. 정답의 근거: 약한 레이어에 쓰면 결과가 가려집니다.
- **C.** The fix stays hidden / 수정이 스테이지에 안 보인다 ✅
  - [정답] 편집 대상을 잘못 지정하면 약한 레이어에 써서 결과가 보이지 않는 문제가 생깁니다.
- **D.** The stage will not open / 스테이지가 열리지 않는다
  - [오답 · 함정: 열기 실패] 약한 레이어에 써도 스테이지는 정상적으로 열립니다.

<details><summary>종합 해설</summary>

정답: C. 약한 레이어에 쓰면 결과가 가려집니다.  
  
왜 그런가요?  
편집 대상을 잘못 지정하면 남의 레이어를 수정하거나, 약한 레이어에 써서 결과가 보이지 않는 문제가 생깁니다.  
  
기억 팁: 엉뚱한 종이에 쓴 메모.  
  
다시 볼 곳: 레슨 「비파괴 협업」 3단계 '편집 대상(Edit Target) 정하기'

</details>

### Q-D2-190 · 2.5 · Intermediate · 적용 · doc-verified

A studio wants three teams to work on one shot without touching each other's files. What setup fits non-destructive collaboration?

> 스튜디오가 세 팀이 서로의 파일을 건드리지 않고 한 샷을 작업하길 원합니다. 비파괴 협업에 맞는 구성은 무엇입니까?

- **A.** Each team keeps a full copy / 팀마다 전체 사본을 가진다
  - [오답 · 함정: 사본] 사본끼리는 서로의 변경을 받지 못합니다. 정답의 근거: 팀별 레이어 소유 + 합성입니다.
- **B.** All teams edit one shared file / 모든 팀이 공유 파일 하나를 편집
  - [오답 · 함정: 공유 파일] 한 파일을 함께 고치면 서로의 작업을 덮어쓰게 됩니다.
- **C.** Teams email changes to one editor / 변경을 편집자 한 명에게 이메일
  - [오답 · 함정: 수작업 병합] 사람이 손으로 합치는 방식은 비파괴 협업 구조가 아닙니다.
- **D.** Team-owned layers, composed / 팀마다 레이어 소유, 샷이 합성 ✅
  - [정답] 에셋·레이아웃·조명 팀이 각자 레이어를 소유하고, 최종 씬이 서브레이어/레퍼런스로 합성합니다.

<details><summary>종합 해설</summary>

정답: D. 팀별 레이어 소유 + 합성입니다.  
  
왜 그런가요?  
로봇 에셋 팀은 robot_asset.usda를, 레이아웃 팀은 layout.usda를, 조명 팀은 lighting.usda를 소유합니다. 최종 씬은 이 레이어들을 서브레이어/레퍼런스로 합성합니다.  
  
기억 팁: 각자 필름, 마지막에 겹치기.  
  
다시 볼 곳: 레슨 「비파괴 협업」 1단계 '비파괴 협업이란'

</details>

### Q-D2-191 · 2.5 · Intermediate · 적용 · doc-verified

A pipeline TD writes rules such as 'only lighting edits /World/Lights; only layout edits transforms'. What is this kind of rule called?

> 파이프라인 TD가 '조명 팀만 /World/Lights를 편집, 레이아웃 팀만 변환을 편집' 같은 규칙을 씁니다. 이런 규칙을 무엇이라고 합니까?

- **A.** Strength ordering / 강도 순서
  - [오답 · 함정: 강도] 강도 순서는 충돌 시 이길 오피니언을 정하는 규칙입니다. 책임 범위가 아닙니다.
- **B.** Ownership / 소유권 ✅
  - [정답] Ownership은 어떤 팀이 어떤 레이어/경로를 책임지는지에 대한 규칙입니다.
- **C.** Load policy / 로드 정책
  - [오답 · 함정: 로드] 로드 정책은 페이로드 로드 여부입니다. 정답의 근거: 책임 범위 규칙 = 소유권입니다.
- **D.** Flattening / 평탄화
  - [오답 · 함정: 평탄화] 평탄화는 레이어를 하나로 굽는 작업입니다. 정답의 근거: 책임 범위 규칙 = 소유권입니다.

<details><summary>종합 해설</summary>

정답: B. 책임 범위 규칙 = 소유권입니다.  
  
왜 그런가요?  
Ownership은 어떤 팀이 어떤 레이어/경로를 책임지는지에 대한 규칙입니다. 컴포지션은 의도를 모르므로 이런 합의가 필요합니다.  
  
기억 팁: 누가 어느 칸을 맡는가.  
  
다시 볼 곳: 레슨 「비파괴 협업」 4단계 '한계: 컴포지션은 의도를 모른다', 핵심 용어

</details>

### Q-D2-192 · 2.5 · Intermediate · 이해 · doc-verified

Why is writing only the needed values (a sparse override) better than re-writing the whole prim in your layer?

> 내 레이어에 프림 전체를 다시 쓰는 것보다 필요한 값만 쓰는 희소 오버라이드가 나은 이유는 무엇입니까?

- **A.** Full rewrites cannot be saved / 전체를 다시 쓰면 저장할 수 없다
  - [오답 · 함정: 저장 불가] 저장은 됩니다. 원본 업데이트를 가리는 것이 문제입니다.
- **B.** Full rewrites load faster / 전체를 다시 쓰면 더 빨리 로드된다
  - [오답 · 함정: 속도] 속도 문제가 아닙니다. 업데이트 추적이 핵심입니다. 정답의 근거: 희소 오버라이드는 원본 업데이트를 막지 않습니다.
- **C.** Sparse overrides are stronger / 희소 오버라이드가 더 강하다
  - [오답 · 함정: 강도] 강도는 위치와 아크로 정해지며 값 개수와 무관합니다. 정답의 근거: 희소 오버라이드는 원본 업데이트를 막지 않습니다.
- **D.** Untouched values follow source / 손대지 않은 값은 원본을 계속 따른다 ✅
  - [정답] 희소 오버라이드는 바꾼 부분만 유지하고 나머지는 원본 업데이트를 그대로 받습니다.

<details><summary>종합 해설</summary>

정답: D. 희소 오버라이드는 원본 업데이트를 막지 않습니다.  
  
왜 그런가요?  
Sparse override는 필요한 값만 덮어쓰는 최소한의 오피니언입니다. 원본이 업데이트되어도 바뀐 부분만 유지됩니다.  
  
기억 팁: 포스트잇은 작을수록 좋다.  
  
다시 볼 곳: 레슨 「비파괴 협업」 2단계 '희소(sparse) 오버라이드', 핵심 용어

</details>

### Q-D2-193 · 2.5 · Advanced · 분석 · 심화 · code-verified

An asset team updates a robot's height after the layout team overrode only its x position. What does this code print?

> 레이아웃 팀이 로봇의 x 위치만 오버라이드한 뒤 에셋 팀이 로봇 높이를 업데이트합니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
asset = Sdf.Layer.CreateAnonymous()
layout = Sdf.Layer.CreateAnonymous()
shot = Usd.Stage.CreateInMemory()
shot.GetRootLayer().subLayerPaths = [layout.identifier, asset.identifier]
D = Sdf.ValueTypeNames.Double
shot.SetEditTarget(Usd.EditTarget(asset))
bot = shot.DefinePrim("/Robot_01")
bot.CreateAttribute("posX", D).Set(0.0)
bot.CreateAttribute("height", D).Set(1.2)
shot.SetEditTarget(Usd.EditTarget(layout))
shot.OverridePrim("/Robot_01").CreateAttribute("posX", D).Set(5.0)
shot.SetEditTarget(Usd.EditTarget(asset))
bot.GetAttribute("height").Set(1.8)
print(bot.GetAttribute("posX").Get(), bot.GetAttribute("height").Get())
```

- **A.** 5.0 1.8 ✅
  - [정답] 레이아웃의 x 오버라이드는 유지되고, 손대지 않은 높이는 에셋의 새 값 1.8을 따릅니다.
- **B.** 5.0 1.2
  - [오답 · 함정: 업데이트 차단] 희소 오버라이드는 바꾸지 않은 값의 업데이트를 막지 않습니다.
- **C.** 0.0 1.8
  - [오답 · 함정: 오버라이드 소실] 레이아웃의 x 오버라이드는 더 강한 레이어에 있어 유지됩니다.
- **D.** 0.0 1.2
  - [오답 · 함정: 둘 다 원본] x는 레이아웃 값, 높이는 업데이트된 원본 값입니다.

<details><summary>종합 해설</summary>

정답: A. 바꾼 값은 유지, 나머지는 원본을 따릅니다.  
  
왜 그런가요?  
희소(sparse) 오버라이드는 원본이 업데이트되어도 바뀐 부분만 유지됩니다. 레이아웃 팀은 에셋 파일을 고치지 않고 자기 레이어에 필요한 부분만 작성했습니다.  
  
기억 팁: 포스트잇 아래 원문은 계속 갱신.  
  
다시 볼 곳: 레슨 「비파괴 협업」 2단계 '희소(sparse) 오버라이드'

</details>

### Q-D2-194 · 2.5 · Advanced · 분석 · 심화 · code-verified

A script writes a light's intensity fix, but forgot to switch the edit target off the weaker base layer. What does this code print?

> 스크립트가 조명 밝기 수정을 쓰는데 편집 대상을 더 약한 base 레이어에서 바꾸지 않았습니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
look = Sdf.Layer.CreateAnonymous()
base = Sdf.Layer.CreateAnonymous()
scene = Usd.Stage.CreateInMemory()
scene.GetRootLayer().subLayerPaths = [look.identifier, base.identifier]
F = Sdf.ValueTypeNames.Float
scene.SetEditTarget(Usd.EditTarget(look))
scene.OverridePrim("/Lights/Key").CreateAttribute("inputs:intensity", F).Set(800)
scene.SetEditTarget(Usd.EditTarget(base))
key = scene.OverridePrim("/Lights/Key")
key.CreateAttribute("inputs:intensity", F).Set(1200)
print(key.GetAttribute("inputs:intensity").Get())
```

- **A.** 1200.0
  - [오답 · 함정: 편집 = 반영] 편집 대상이 약한 레이어라 새 값이 가려집니다.
- **B.** 800.0 ✅
  - [정답] 수정이 약한 base 레이어에 기록되어, 더 강한 look 레이어의 800이 계속 이깁니다.
- **C.** 1000.0
  - [오답 · 함정: 평균] 값을 평균 내지 않습니다. 정답의 근거: 약한 레이어에 쓴 수정은 가려집니다.
- **D.** None
  - [오답 · 함정: 값 소실] 두 레이어 모두 값이 있어 None이 아닙니다. 정답의 근거: 약한 레이어에 쓴 수정은 가려집니다.

<details><summary>종합 해설</summary>

정답: B. 약한 레이어에 쓴 수정은 가려집니다.  
  
왜 그런가요?  
stage.SetEditTarget(layer)로 내가 쓰는 오피니언이 어느 레이어에 기록될지 정합니다. 편집 대상을 잘못 지정하면 약한 레이어에 써서 결과가 보이지 않는 문제가 생깁니다.  
  
기억 팁: 엉뚱한 종이에 쓴 수정.  
  
다시 볼 곳: 레슨 「비파괴 협업」 3단계 '편집 대상(Edit Target) 정하기'

</details>

### Q-D2-195 · 2.5 · Advanced · 분석 · doc-verified

Two teams keep overriding the same robot's color in their own layers. Each time the stronger layer 'wins', the other team files a bug. What is the best long-term fix?

> 두 팀이 각자 레이어에서 같은 로봇의 색을 계속 덮어씁니다. 매번 더 강한 레이어가 '이기면' 다른 팀이 버그를 보고합니다. 가장 좋은 장기 해결책은 무엇입니까?

- **A.** Merge both layers by averaging / 두 레이어를 평균으로 합친다
  - [오답 · 함정: 평균] USD는 평균 내지 않으며, 의도를 정하는 방법도 아닙니다.
- **B.** Add an even stronger third layer / 더 강한 세 번째 레이어를 추가한다
  - [오답 · 함정: 덮어쓰기] 더 강한 레이어를 얹으면 원인을 숨기고 설명할 수 없는 레이어만 늘어납니다.
- **C.** Let the most recent save win / 가장 최근 저장이 이기게 한다
  - [오답 · 함정: 저장 시각] 강도는 저장 시각과 무관하며, 의도 문제도 풀리지 않습니다.
- **D.** Agree on who owns that property / 그 프로퍼티의 소유 팀을 합의한다 ✅
  - [정답] 컴포지션은 강도로 하나를 고를 뿐이라, 어느 팀이 그 값을 책임지는지 소유권을 합의해야 합니다.

<details><summary>종합 해설</summary>

정답: D. 의도 충돌은 소유권 합의로 풉니다.  
  
왜 그런가요?  
컴포지션은 강도 규칙에 따라 하나를 '선택'할 뿐 어느 쪽이 '의도된' 값인지 판단하지 않습니다. 두 파일을 모두 보존했다고 충돌이 해결된 것이 아니므로, 소유권과 의도를 팀 간에 합의해야 합니다.  
  
기억 팁: 같은 문장에 포스트잇 두 장이면 회의.  
  
다시 볼 곳: 레슨 「비파괴 협업」 4단계 '한계: 컴포지션은 의도를 모른다'

</details>

### Q-D2-196 · 2.5 · Beginner · 기억 · doc-verified

A pipeline doc asks artists to keep every shot fix a 'sparse override'. What are they being asked to do?

> 파이프라인 문서가 모든 샷 수정을 'sparse override'로 유지하라고 요청합니다. 무엇을 하라는 뜻입니까?

- **A.** Overriding only changed values / 바꿀 부분만 적는 오버라이드 ✅
  - [정답] sparse override는 바꿀 부분만 적는, 필요한 값만 덮어쓰는 최소한의 오피니언입니다.
- **B.** Overriding values at random times / 아무 때나 값을 덮어쓰기
  - [오답 · 함정: 일상 의미] sparse의 '드문드문'을 시간으로 오해한 것입니다.
- **C.** Deleting unused prims from a file / 파일에서 안 쓰는 프림 삭제
  - [오답 · 함정: 삭제] 오버라이드는 삭제가 아닙니다. 정답의 근거: sparse override = 바꿀 부분만 적기입니다.
- **D.** Copying a whole prim into a layer / 프림 전체를 레이어에 복사
  - [오답 · 함정: 전체 복사] 전체 복사는 희소 오버라이드의 반대입니다. 정답의 근거: sparse override = 바꿀 부분만 적기입니다.

<details><summary>종합 해설</summary>

정답: A. sparse override = 바꿀 부분만 적기입니다.  
  
왜 그런가요?  
sparse override는 바꿀 부분만 적는 오버라이드이며, 원본이 업데이트되어도 바뀐 부분만 유지됩니다.  
  
기억 팁: sparse = 꼭 필요한 곳만.  
  
다시 볼 곳: 레슨 「비파괴 협업」 2단계 '희소(sparse) 오버라이드', 시험 영어

</details>

### Q-D2-197 · 2.5 · Beginner · 기억 · doc-verified

In exam English, what is the 'edit target'?

> 시험 영어에서 'edit target'은 무엇입니까?

- **A.** The strongest layer in the stack / 스택에서 가장 강한 레이어
  - [오답 · 함정: 최강 레이어] 편집 대상은 원하는 레이어로 정할 수 있으며 가장 강한 레이어와 같지 않을 수 있습니다.
- **B.** The prim selected in the viewer / 뷰어에서 선택한 프림
  - [오답 · 함정: 선택 프림] 선택한 프림이 아니라 기록 레이어를 뜻합니다. 정답의 근거: edit target = 기록될 레이어입니다.
- **C.** Layer that receives new opinions / 새 오피니언이 기록될 레이어 ✅
  - [정답] Edit target은 스테이지에서 작성한 오피니언이 기록될 레이어입니다.
- **D.** The file a reference points to / 레퍼런스가 가리키는 파일
  - [오답 · 함정: 레퍼런스 대상] 레퍼런스 대상과는 다른 개념입니다. 정답의 근거: edit target = 기록될 레이어입니다.

<details><summary>종합 해설</summary>

정답: C. edit target = 기록될 레이어입니다.  
  
왜 그런가요?  
Edit target은 스테이지에서 작성한 오피니언이 기록될 레이어입니다. Python에서는 stage.SetEditTarget(layer)로 정합니다.  
  
기억 팁: 어느 종이에 펜을 댈까.  
  
다시 볼 곳: 레슨 「비파괴 협업」 3단계 '편집 대상(Edit Target) 정하기', 핵심 용어

</details>

### Q-D2-198 · 2.5 · Beginner · 이해 · doc-verified

In the 'sticky notes on a shared report' analogy, what does a sticky note represent?

> '공유 보고서의 포스트잇' 비유에서 포스트잇은 무엇을 나타냅니까?

- **A.** The original source file / 원본 파일
  - [오답 · 함정: 원문] 원문은 남의 원본 파일에 해당합니다. 정답의 근거: 포스트잇 = 내 레이어의 오피니언입니다.
- **B.** Your opinion, your layer / 내 레이어의 오피니언 ✅
  - [정답] 원문(남의 원본)을 직접 고치지 않고 바꾸고 싶은 부분 위에만 붙이는 포스트잇이 내 레이어의 오피니언입니다.
- **C.** A deleted section of text / 지운 문장
  - [오답 · 함정: 삭제] 포스트잇은 지우는 것이 아니라 덧붙이는 것입니다. 정답의 근거: 포스트잇 = 내 레이어의 오피니언입니다.
- **D.** A full rewritten copy / 통째로 다시 쓴 사본
  - [오답 · 함정: 사본] 통째 사본은 비파괴 협업 방식이 아닙니다. 정답의 근거: 포스트잇 = 내 레이어의 오피니언입니다.

<details><summary>종합 해설</summary>

정답: B. 포스트잇 = 내 레이어의 오피니언입니다.  
  
왜 그런가요?  
공유 보고서 원문을 직접 고치지 않고, 바꾸고 싶은 문장 위에만 포스트잇을 붙인다고 생각해 보세요. 원문이 새 버전으로 바뀌어도 포스트잇은 그 자리에 남습니다.  
  
기억 팁: 원문 위 포스트잇.  
  
다시 볼 곳: 레슨 「비파괴 협업」 쉬운 비유: 공유 문서의 포스트잇

</details>

### Q-D2-199 · 2.5 · Beginner · 이해 · doc-verified

Which action breaks non-destructive collaboration?

> 다음 중 비파괴 협업을 깨는 행동은 무엇입니까?

- **A.** Editing the asset team's file directly / 에셋 팀 파일을 직접 고치기 ✅
  - [정답] 남의 원본 파일을 직접 고치면 비파괴 협업이 깨집니다. 내 레이어에 오피니언을 써야 합니다.
- **B.** Writing an over in your own layer / 내 레이어에 over 작성
  - [오답 · 함정: 정상 방식] 자기 레이어에 over를 쓰는 것은 비파괴 협업의 기본입니다.
- **C.** Setting the edit target to your layer / 편집 대상을 내 레이어로 지정
  - [오답 · 함정: 정상 방식] 자기 레이어를 편집 대상으로 정하는 것은 올바른 습관입니다.
- **D.** Overriding only changed values / 바뀐 값만 오버라이드
  - [오답 · 함정: 정상 방식] 희소 오버라이드는 비파괴 협업 방식입니다. 정답의 근거: 원본 직접 수정이 비파괴 협업을 깹니다.

<details><summary>종합 해설</summary>

정답: A. 원본 직접 수정이 비파괴 협업을 깹니다.  
  
왜 그런가요?  
비파괴 협업이란 '남의 원본 파일을 직접 고치지 않고, 내 레이어에 내 오피니언만 작성하는 방식'입니다. 원본 에셋 파일을 직접 수정하는 것은 흔한 실수입니다.  
  
기억 팁: 원문에 펜 대지 않기.  
  
다시 볼 곳: 레슨 「비파괴 협업」 1단계 '비파괴 협업이란'

</details>

### Q-D2-200 · 2.5 · Beginner · 적용 · doc-verified

A lighting artist must dim one lamp in a shot owned by layout and asset teams. Where should the change go?

> 조명 아티스트가 레이아웃·에셋 팀이 소유한 샷에서 램프 하나를 어둡게 해야 합니다. 변경은 어디에 써야 합니까?

- **A.** A private copy of shot.usda / shot.usda의 개인 사본
  - [오답 · 함정: 사본] 사본은 팀 간 합성 구조 밖에 놓입니다. 정답의 근거: 자기 팀 레이어에 씁니다.
- **B.** robot_asset.usda (asset team) / 에셋 팀의 robot_asset.usda
  - [오답 · 함정: 에셋 파일] 에셋 팀 원본을 고치면 비파괴 협업이 깨집니다. 정답의 근거: 자기 팀 레이어에 씁니다.
- **C.** layout.usda (layout team) / 레이아웃 팀의 layout.usda
  - [오답 · 함정: 남의 레이어] 레이아웃 팀이 소유한 레이어입니다. 정답의 근거: 자기 팀 레이어에 씁니다.
- **D.** lighting.usda, the team's layer / 조명 팀 레이어 lighting.usda ✅
  - [정답] 각 팀은 자기 레이어를 소유하므로 조명 변경은 조명 팀 레이어에 씁니다.

<details><summary>종합 해설</summary>

정답: D. 자기 팀 레이어에 씁니다.  
  
왜 그런가요?  
로봇 에셋 팀은 robot_asset.usda를, 레이아웃 팀은 layout.usda를, 조명 팀은 lighting.usda를 소유합니다. 최종 씬은 이 레이어들을 합성합니다.  
  
기억 팁: 자기 필름에만 그리기.  
  
다시 볼 곳: 레슨 「비파괴 협업」 1단계 '비파괴 협업이란'

</details>

### Q-D2-201 · 2.5 · Intermediate · 분석 · doc-verified

A script set the edit target to the asset team's layer by mistake and then 'fixed' a robot's color. What problem has it caused?

> 스크립트가 실수로 편집 대상을 에셋 팀 레이어로 지정한 뒤 로봇 색을 '수정'했습니다. 어떤 문제를 일으켰습니까?

- **A.** The color is averaged with layout / 레이아웃 값과 평균 낸다
  - [오답 · 함정: 평균] USD는 값을 평균 내지 않습니다. 정답의 근거: 잘못된 편집 대상은 남의 레이어를 고칩니다.
- **B.** Nothing; any target is fine / 문제없다. 어떤 대상이든 괜찮다
  - [오답 · 함정: 대상 무관] 편집 대상은 기록 위치를 정하므로 중요합니다. 정답의 근거: 잘못된 편집 대상은 남의 레이어를 고칩니다.
- **C.** It edited another team's layer / 다른 팀의 레이어를 수정했다 ✅
  - [정답] 편집 대상을 잘못 지정하면 남의 레이어를 수정하는 문제가 생깁니다. 잘못된 편집 대상은 남의 레이어를 고칩니다.
- **D.** The stage switched to LoadNone / 스테이지가 LoadNone으로 바뀌었다
  - [오답 · 함정: 로드 정책] 편집 대상은 로드 정책과 관계없습니다. 정답의 근거: 잘못된 편집 대상은 남의 레이어를 고칩니다.

<details><summary>종합 해설</summary>

정답: C. 잘못된 편집 대상은 남의 레이어를 고칩니다.  
  
왜 그런가요?  
편집 대상을 잘못 지정하면 남의 레이어를 수정하거나, 약한 레이어에 써서 결과가 보이지 않는 문제가 생깁니다. 편집 대상을 확인하지 않고 작성하는 것은 흔한 실수입니다.  
  
기억 팁: 남의 노트에 쓴 메모.  
  
다시 볼 곳: 레슨 「비파괴 협업」 3단계 '편집 대상(Edit Target) 정하기'

</details>

### Q-D2-202 · 2.5 · Intermediate · 적용 · doc-verified

A layout TD writes 'over "Forklift_02" { position }' in layout.usda. A month later the asset team replaces the forklift's wheels. What happens to the shot?

> 레이아웃 TD가 layout.usda에 'over "Forklift_02" { 위치 }'를 적었습니다. 한 달 뒤 에셋 팀이 지게차 바퀴를 교체합니다. 샷은 어떻게 됩니까?

- **A.** Position resets to the asset default / 위치가 에셋 기본값으로 돌아간다
  - [오답 · 함정: 오버라이드 소실] 레이아웃의 위치 오버라이드는 유지됩니다. 정답의 근거: 희소 오버라이드는 바꾼 부분만 유지합니다.
- **B.** Old wheels until layout re-saves / 레이아웃을 다시 저장할 때까지 옛 바퀴
  - [오답 · 함정: 재저장 필요] 레이아웃을 다시 저장할 필요가 없습니다. 원본 업데이트가 바로 반영됩니다.
- **C.** New wheels, same layout position / 새 바퀴, 같은 레이아웃 위치 ✅
  - [정답] 희소 오버라이드는 위치만 유지하고 나머지는 원본의 새 내용을 따릅니다. 희소 오버라이드는 바꾼 부분만 유지합니다.
- **D.** The over breaks and errors / over가 깨져 오류가 난다
  - [오답 · 함정: 오류] 희소 오버라이드는 원본 변경과 충돌하지 않습니다. 정답의 근거: 희소 오버라이드는 바꾼 부분만 유지합니다.

<details><summary>종합 해설</summary>

정답: C. 희소 오버라이드는 바꾼 부분만 유지합니다.  
  
왜 그런가요?  
layout.usda에 over "Robot_01" { 위치 } 처럼 '필요한 부분만' 작성하는 희소 오버라이드는 원본이 업데이트되어도 바뀐 부분만 유지됩니다.  
  
기억 팁: 포스트잇은 남고 원문은 새 버전.  
  
다시 볼 곳: 레슨 「비파괴 협업」 2단계 '희소(sparse) 오버라이드'

</details>

### Q-D2-203 · 2.5 · Intermediate · 분석 · doc-verified

A producer says: 'We kept both teams' files, so the conflict over the conveyor speed is handled.' What is missing?

> 프로듀서가 '두 팀 파일을 모두 보존했으니 컨베이어 속도 충돌은 처리됐다'고 말합니다. 무엇이 빠졌습니까?

- **A.** A third file averaging the two / 두 값을 평균한 세 번째 파일
  - [오답 · 함정: 평균] 평균은 USD 규칙도 아니고 의도도 정하지 않습니다. 정답의 근거: 보존은 해결이 아닙니다. 의도 합의가 필요합니다.
- **B.** Agreeing whose value is intended / 어느 값이 의도된 것인지 합의 ✅
  - [정답] 두 파일을 모두 보존했다고 충돌이 해결된 것이 아니므로, 소유권과 의도를 팀 간에 합의해야 합니다.
- **C.** Converting both files to .usdc / 두 파일을 .usdc로 변환
  - [오답 · 함정: 포맷] 포맷은 충돌 해결과 관계없습니다. 정답의 근거: 보존은 해결이 아닙니다. 의도 합의가 필요합니다.
- **D.** Nothing; strength handles intent / 없다. 강도가 의도를 처리한다
  - [오답 · 함정: 강도 = 의도] 강도 규칙은 하나를 고를 뿐 의도를 판단하지 않습니다.

<details><summary>종합 해설</summary>

정답: B. 보존은 해결이 아닙니다. 의도 합의가 필요합니다.  
  
왜 그런가요?  
컴포지션은 강도 규칙에 따라 하나를 '선택'할 뿐 어느 쪽이 '의도된' 값인지 판단하지 않습니다. 두 파일을 모두 보존했다고 충돌이 해결된 것이 아닙니다.  
  
기억 팁: 포스트잇 두 장 = 회의 필요.  
  
다시 볼 곳: 레슨 「비파괴 협업」 4단계 '한계: 컴포지션은 의도를 모른다'

</details>

### Q-D2-204 · 2.5 · Beginner · 이해 · doc-verified

Why should a script check its edit target before writing opinions?

> 스크립트가 오피니언을 쓰기 전에 편집 대상을 확인해야 하는 이유는 무엇입니까?

- **A.** To set the file's defaultPrim / 파일의 defaultPrim을 정하려고
  - [오답 · 함정: defaultPrim] defaultPrim과는 별개입니다. 정답의 근거: 편집 대상이 기록 위치를 정합니다.
- **B.** To make the stage load faster / 스테이지를 더 빨리 로드하려고
  - [오답 · 함정: 속도] 편집 대상은 로딩 속도와 관계없습니다. 정답의 근거: 편집 대상이 기록 위치를 정합니다.
- **C.** To pick the variant selection / 배리언트 선택을 고르려고
  - [오답 · 함정: 배리언트] 배리언트 선택과는 별개입니다. 정답의 근거: 편집 대상이 기록 위치를 정합니다.
- **D.** To write to the intended layer / 의도한 레이어에 쓰기 위해 ✅
  - [정답] 편집 대상이 내 오피니언이 기록될 레이어를 정하므로, 확인하지 않으면 남의 레이어나 약한 레이어에 쓸 수 있습니다.

<details><summary>종합 해설</summary>

정답: D. 편집 대상이 기록 위치를 정합니다.  
  
왜 그런가요?  
stage.SetEditTarget(layer)로 내가 쓰는 오피니언이 어느 레이어에 기록될지 정합니다. 편집 대상을 잘못 지정하면 남의 레이어를 수정하거나, 약한 레이어에 써서 결과가 보이지 않습니다.  
  
기억 팁: 쓰기 전에 종이 확인.  
  
다시 볼 곳: 레슨 「비파괴 협업」 3단계 '편집 대상(Edit Target) 정하기'

</details>

### Q-D2-205 · 2.5 · Intermediate · 적용 · doc-verified

A shot needs a prim that exists only in the asset to have one extra attribute, without redefining the prim. Which specifier should the shot layer use?

> 샷이 에셋에만 있는 프림에 프림을 다시 정의하지 않고 어트리뷰트 하나를 더해야 합니다. 샷 레이어는 어떤 지정자를 써야 합니까?

- **A.** over ✅
  - [정답] over는 프림을 새로 정의하지 않고 기존 프림에 오피니언만 덧붙이는 지정자입니다.
- **B.** def
  - [오답 · 함정: 새 정의] def는 프림을 정의하는 지정자입니다. 덧붙이기만 할 때는 over가 맞습니다.
- **C.** class
  - [오답 · 함정: 클래스] class는 공유 오피니언용 클래스 프림을 만듭니다. 정답의 근거: 덧붙이기만 할 때는 over입니다.
- **D.** rel
  - [오답 · 함정: 릴레이션십] rel은 지정자가 아니라 릴레이션십 프로퍼티 선언입니다.

<details><summary>종합 해설</summary>

정답: A. 덧붙이기만 할 때는 over입니다.  
  
왜 그런가요?  
over는 프림을 새로 정의하지 않고 기존 프림에 오피니언만 덧붙이는 지정자입니다. 희소 오버라이드는 over로 필요한 부분만 적습니다.  
  
기억 팁: over = 덧붙이기 전용.  
  
다시 볼 곳: 레슨 「비파괴 협업」 2단계 '희소(sparse) 오버라이드', 핵심 용어

</details>

### Q-D2-206 · 2.5 · Advanced · 분석 · 심화 · code-verified

A layout team writes into its own layer while an asset layer sits underneath. What does this code print?

> 레이아웃 팀이 아래에 에셋 레이어가 있는 상태에서 자기 레이어에 씁니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
asset_layer = Sdf.Layer.CreateAnonymous()
layout_layer = Sdf.Layer.CreateAnonymous()
scene = Usd.Stage.CreateInMemory()
scene.GetRootLayer().subLayerPaths = [layout_layer.identifier, asset_layer.identifier]
scene.SetEditTarget(Usd.EditTarget(asset_layer))
scene.DefinePrim("/Rack").CreateAttribute("shelves", Sdf.ValueTypeNames.Double).Set(1.0)
scene.SetEditTarget(Usd.EditTarget(layout_layer))
scene.GetAttributeAtPath("/Rack.shelves").Set(3.0)
asset_val = asset_layer.GetAttributeAtPath("/Rack.shelves").default
print(scene.GetAttributeAtPath("/Rack.shelves").Get(), layout_layer.GetAttributeAtPath("/Rack.shelves") is not None, asset_val == 3.0)
```

- **A.** 1.0 False False
  - [오답 · 함정: 편집 무시] layout이 더 강하고 그곳에 값이 기록되어 3.0이 보입니다.
- **B.** 3.0 True True
  - [오답 · 함정: 원본도 수정] 편집 대상이 layout이라 asset 레이어에는 아무것도 기록되지 않습니다.
- **C.** 3.0 True False ✅
  - [정답] 편집 대상을 layout으로 정했으므로 새 오피니언은 layout에만 기록되고 asset 레이어는 그대로입니다.
- **D.** 3.0 False True
  - [오답 · 함정: 정반대] 기록된 레이어가 뒤바뀌었습니다. 정답의 근거: 편집 대상 레이어에만 기록됩니다.

<details><summary>종합 해설</summary>

정답: C. 편집 대상 레이어에만 기록됩니다.  
  
왜 그런가요?  
stage.SetEditTarget(layer)로 내가 쓰는 오피니언이 어느 레이어에 기록될지 정합니다. 비파괴 협업은 남의 원본을 고치지 않고 내 레이어에만 오피니언을 작성합니다.  
  
기억 팁: 내 종이에만 펜.  
  
다시 볼 곳: 레슨 「비파괴 협업」 1단계 '비파괴 협업이란', 3단계 '편집 대상(Edit Target) 정하기'

</details>

### Q-D2-207 · 2.5 · Advanced · 분석 · doc-verified

A vendor ships robot.usda weekly. The studio's layout team currently opens robot.usda, moves the arm, and saves it, so every vendor update wipes the layout work. Which process change fixes this?

> 공급사가 매주 robot.usda를 보냅니다. 스튜디오 레이아웃 팀은 지금 robot.usda를 열어 팔을 옮기고 저장해서, 공급사 업데이트마다 레이아웃 작업이 지워집니다. 어떤 절차 변경이 이를 해결합니까?

- **A.** Ask the vendor to stop updating / 공급사에 업데이트 중단 요청
  - [오답 · 함정: 업데이트 차단] 업데이트를 막는 것은 협업 해결책이 아닙니다. 정답의 근거: 원본 대신 자기 레이어에 희소 오버라이드를 씁니다.
- **B.** Sparse overs in a layout layer / 내 레이어에 희소 over ✅
  - [정답] 원본을 고치지 않고 자기 레이어에 바꿀 부분만 over로 적으면, 공급사 업데이트 후에도 그 부분이 유지됩니다.
- **C.** Re-apply the edits by hand weekly / 매주 손으로 다시 적용
  - [오답 · 함정: 수작업] 같은 작업을 반복하는 것은 비파괴 협업의 목적과 반대입니다.
- **D.** Flatten each vendor delivery first / 공급사 전달본을 먼저 평탄화
  - [오답 · 함정: 평탄화] 평탄화해도 원본을 직접 고치는 구조는 그대로입니다. 정답의 근거: 원본 대신 자기 레이어에 희소 오버라이드를 씁니다.

<details><summary>종합 해설</summary>

정답: B. 원본 대신 자기 레이어에 희소 오버라이드를 씁니다.  
  
왜 그런가요?  
레이아웃 팀이 로봇 위치를 바꿀 때 에셋 파일을 열어 수정하는 대신, layout.usda에 '필요한 부분만' 작성합니다. 이런 희소(sparse) 오버라이드는 원본이 업데이트되어도 바뀐 부분만 유지됩니다.  
  
기억 팁: 원본은 공급사 것, 포스트잇은 우리 것.  
  
다시 볼 곳: 레슨 「비파괴 협업」 2단계 '희소(sparse) 오버라이드'

</details>

### Q-D2-208 · 2.6 · Beginner · 이해 · doc-verified

A conveyor prim offers three variant sets: speed (slow/fast), belt (rubber/steel), and guard (on/off). When every set has a selection, how many variants are active on the prim?

> 컨베이어 프림에 배리언트 세트 셋이 있습니다. speed(slow/fast), belt(rubber/steel), guard(on/off). 모든 세트에 선택이 있을 때 프림에서 활성인 배리언트는 몇 개입니까?

- **A.** Any number in each set / 세트마다 몇 개든
  - [오답 · 함정: 다중 선택] 한 세트에서 여러 배리언트를 동시에 선택할 수 있다는 것은 오해입니다.
- **B.** Only one for the whole prim / 프림 전체에서 하나
  - [오답 · 함정: 프림당 하나] 선택은 세트마다 따로입니다. 세트가 셋이면 세 개가 선택됩니다.
- **C.** Three, one per set / 세트마다 하나씩 셋 ✅
  - [정답] 한 프림에 여러 배리언트 세트를 둘 수 있고, 세트마다 한 번에 하나만 선택됩니다.
- **D.** None until the file is flattened / 평탄화 전에는 선택 불가
  - [오답 · 함정: 평탄화 필요] 선택은 평탄화와 관계없이 언제든 할 수 있습니다.

<details><summary>종합 해설</summary>

정답: C. 세트마다 하나씩 선택됩니다.  
  
왜 그런가요?  
한 프림에 여러 배리언트 세트(그리퍼, 색상, LOD)를 둘 수 있고, 세트마다 한 번에 하나만 선택됩니다.  
  
기억 팁: 옵션표 줄마다 하나.  
  
다시 볼 곳: 레슨 「배리언트 세트」 1단계 '배리언트 세트와 배리언트'

</details>

### Q-D2-209 · 2.6 · Beginner · 기억 · doc-verified

Is a variant selection an application setting or data stored in a layer?

> 배리언트 선택은 앱 설정입니까, 레이어에 저장되는 데이터입니까?

- **A.** A file-name suffix like _red / _red 같은 파일 이름 접미사
  - [오답 · 함정: 파일 이름] 파일 이름이 선택을 정하지 않습니다. 정답의 근거: 배리언트 선택은 레이어 데이터입니다.
- **B.** An app setting stored per user / 사용자별 앱 설정
  - [오답 · 함정: 앱 설정] 선택은 앱 설정이 아니라 레이어 데이터입니다. 정답의 근거: 배리언트 선택은 레이어 데이터입니다.
- **C.** A temporary viewer-only state / 뷰어 전용 임시 상태
  - [오답 · 함정: 뷰어 상태] 레이어에 기록되므로 다른 툴에서도 같은 선택이 보입니다.
- **D.** Data: an opinion in a layer / 데이터: 레이어에 적히는 오피니언 ✅
  - [정답] 배리언트 선택 자체도 오피니언(메타데이터)이며 레이어에 적히는 데이터입니다.

<details><summary>종합 해설</summary>

정답: D. 배리언트 선택은 레이어 데이터입니다.  
  
왜 그런가요?  
배리언트 '선택' 자체도 오피니언(메타데이터)입니다. 선택은 앱 설정이 아니라 레이어에 적히는 데이터입니다.  
  
기억 팁: 선택 = 레이어에 적힌 메모.  
  
다시 볼 곳: 레슨 「배리언트 세트」 2단계 '선택도 오피니언이다'

</details>

### Q-D2-210 · 2.6 · Beginner · 이해 · doc-verified

A sensor rig asset has a 'mount' variant set with front, roof, and rear. The author never wrote a selection anywhere, and no fallback exists. Which mount appears in the shot?

> 센서 리그 에셋에 front, roof, rear가 있는 'mount' 배리언트 세트가 있습니다. 작성자가 어디에도 선택을 적지 않았고 폴백도 없습니다. 샷에는 어떤 마운트가 나타납니까?

- **A.** The first variant listed / 첫 번째로 나열된 배리언트
  - [오답 · 함정: 첫 번째 자동] 첫 번째 배리언트가 자동으로 선택되지 않습니다.
- **B.** No variant at all / 어떤 배리언트도 적용 안 됨 ✅
  - [정답] 선택이 없으면 그 세트의 어떤 배리언트도 적용되지 않으며, 첫 번째 배리언트가 자동으로 고르는 일도 없습니다.
- **C.** The last variant authored / 마지막으로 작성된 배리언트
  - [오답 · 함정: 마지막 자동] 작성 순서로 고르지 않습니다. 정답의 근거: 선택이 없으면 아무 배리언트도 적용되지 않습니다.
- **D.** All variants merged / 모든 배리언트를 합친 것
  - [오답 · 함정: 전부 적용] 선택이 없으면 아무것도 적용되지 않습니다. 정답의 근거: 선택이 없으면 아무 배리언트도 적용되지 않습니다.

<details><summary>종합 해설</summary>

정답: B. 선택이 없으면 아무 배리언트도 적용되지 않습니다.  
  
왜 그런가요?  
배리언트 세트를 만들어 두기만 하고 어느 레이어에도 선택을 적지 않으면(폴백 선택도 없으면), 그 세트의 어떤 배리언트도 적용되지 않습니다. 첫 번째 배리언트가 자동으로 고르는 일도 없습니다.  
  
기억 팁: 안 고르면 빈 접시.  
  
다시 볼 곳: 레슨 「배리언트 세트」 3단계 '선택이 없으면 아무 배리언트도 적용되지 않는다'

</details>

### Q-D2-211 · 2.6 · Beginner · 이해 · doc-verified

What can a variant contain?

> 배리언트 안에는 무엇을 넣을 수 있습니까?

- **A.** Only metadata, no prims / 메타데이터만, 프림은 불가
  - [오답 · 함정: 프림 불가] 자식 프림도 넣을 수 있습니다. 정답의 근거: 배리언트에는 어떤 오피니언이든 들어갑니다.
- **B.** Only color attribute values / 색 어트리뷰트 값만
  - [오답 · 함정: 색 전용] 색에 한정되지 않습니다. 정답의 근거: 배리언트에는 어떤 오피니언이든 들어갑니다.
- **C.** Any opinion, prims included / 어떤 오피니언이든 ✅
  - [정답] 배리언트 안에는 어트리뷰트 값뿐 아니라 자식 프림, 레퍼런스, 페이로드 등 어떤 오피니언이든 넣을 수 있습니다.
- **D.** Only references to other files / 다른 파일 레퍼런스만
  - [오답 · 함정: 레퍼런스 전용] 레퍼런스뿐 아니라 어떤 오피니언이든 됩니다. 정답의 근거: 배리언트에는 어떤 오피니언이든 들어갑니다.

<details><summary>종합 해설</summary>

정답: C. 배리언트에는 어떤 오피니언이든 들어갑니다.  
  
왜 그런가요?  
배리언트 안에는 어트리뷰트 값뿐 아니라 자식 프림, 레퍼런스, 페이로드 등 어떤 오피니언이든 넣을 수 있습니다. 예를 들어 suction 배리언트 안에서만 진공 컵 메시를 레퍼런스할 수 있습니다.  
  
기억 팁: 옵션 상자에는 무엇이든.  
  
다시 볼 곳: 레슨 「배리언트 세트」 4단계 '배리언트 안에는 무엇이든 넣을 수 있다'

</details>

### Q-D2-212 · 2.6 · Beginner · 기억 · doc-verified

What happens to the unselected alternatives when a stage with a variant set is flattened?

> 배리언트 세트가 있는 스테이지를 평탄화하면 선택되지 않은 대안은 어떻게 됩니까?

- **A.** They stay selectable afterward / 이후에도 고를 수 있다
  - [오답 · 함정: 선택 유지] Flatten 후에도 다른 배리언트를 선택할 수 있다는 것은 오해입니다.
- **B.** Lost; only the selection is baked / 선택된 것만 남는다 ✅
  - [정답] Flatten하면 현재 선택된 배리언트 내용만 구워지고 나머지 대안은 사라집니다.
- **C.** They become separate layers / 별도 레이어가 된다
  - [오답 · 함정: 레이어 분리] 대안이 레이어로 분리되어 남지 않습니다. 정답의 근거: 평탄화하면 선택된 배리언트만 남습니다.
- **D.** They are merged into one value / 하나의 값으로 합쳐진다
  - [오답 · 함정: 병합] 대안을 합치지 않습니다. 선택된 것만 남습니다. 정답의 근거: 평탄화하면 선택된 배리언트만 남습니다.

<details><summary>종합 해설</summary>

정답: B. 평탄화하면 선택된 배리언트만 남습니다.  
  
왜 그런가요?  
Flatten으로 단일 레이어를 만들면 현재 선택된 배리언트 내용만 구워지고(baked) 나머지 대안은 사라집니다.  
  
기억 팁: 굽고 나면 메뉴판은 없다.  
  
다시 볼 곳: 레슨 「배리언트 세트」 7단계 '평탄화하면 선택된 것만 남는다'

</details>

### Q-D2-213 · 2.6 · Beginner · 이해 · doc-verified

In the 'car options sheet' analogy, what is a variant set?

> '자동차 옵션표' 비유에서 배리언트 세트는 무엇입니까?

- **A.** The car factory / 자동차 공장
  - [오답 · 함정: 무관] 비유의 구조와 맞지 않습니다. 정답의 근거: 옵션표 한 줄 = 배리언트 세트입니다.
- **B.** The whole car body / 자동차 차체 전체
  - [오답 · 함정: 차체] 차체는 배리언트 밖의 공통 부분입니다. 정답의 근거: 옵션표 한 줄 = 배리언트 세트입니다.
- **C.** A single choice in a row / 한 줄 안의 선택지 하나
  - [오답 · 함정: 배리언트] 한 줄 안의 선택지 하나는 배리언트입니다. 정답의 근거: 옵션표 한 줄 = 배리언트 세트입니다.
- **D.** One row of the options / 옵션표의 한 줄 ✅
  - [정답] 옵션표 한 줄이 배리언트 세트이고, 그 안의 선택지가 배리언트입니다. 옵션표 한 줄 = 배리언트 세트입니다.

<details><summary>종합 해설</summary>

정답: D. 옵션표 한 줄 = 배리언트 세트입니다.  
  
왜 그런가요?  
같은 차라도 색상과 바퀴 옵션을 고를 수 있습니다. 옵션표 한 줄이 배리언트 세트, 그 안의 선택지가 배리언트입니다.  
  
기억 팁: 줄 = 세트, 칸 = 배리언트.  
  
다시 볼 곳: 레슨 「배리언트 세트」 쉬운 비유: 자동차 옵션표

</details>

### Q-D2-214 · 2.6 · Intermediate · 적용 · doc-verified

An asset's default gripper selection is 'suction', but one shot needs 'finger'. How should the shot change it?

> 에셋의 기본 그리퍼 선택은 'suction'인데 한 샷에서는 'finger'가 필요합니다. 샷은 어떻게 바꿔야 합니까?

- **A.** Edit the asset's default selection / 에셋의 기본 선택을 고친다
  - [오답 · 함정: 원본 수정] 에셋을 고치면 다른 모든 샷의 선택도 바뀝니다. 정답의 근거: 샷에서 더 강한 선택 오피니언을 적습니다.
- **B.** A stronger selection in the shot / 샷에 더 강한 선택 작성 ✅
  - [정답] 선택도 오피니언이라 씬 레이어에서 더 강한 오피니언으로 선택을 바꿀 수 있습니다.
- **C.** Delete the suction variant / suction 배리언트를 지운다
  - [오답 · 함정: 삭제] 대안을 지우면 다른 샷이 쓸 수 없습니다. 정답의 근거: 샷에서 더 강한 선택 오피니언을 적습니다.
- **D.** Change an app preference / 앱 환경설정을 바꾼다
  - [오답 · 함정: 앱 설정] 선택은 앱 설정이 아니라 레이어 데이터입니다. 정답의 근거: 샷에서 더 강한 선택 오피니언을 적습니다.

<details><summary>종합 해설</summary>

정답: B. 샷에서 더 강한 선택 오피니언을 적습니다.  
  
왜 그런가요?  
배리언트 '선택' 자체도 오피니언(메타데이터)입니다. 따라서 에셋에서 기본 선택을 정하고, 씬 레이어에서 더 강한 오피니언으로 선택을 바꿀 수 있습니다.  
  
기억 팁: 기본 주문은 에셋, 변경 주문은 샷.  
  
다시 볼 곳: 레슨 「배리언트 세트」 2단계 '선택도 오피니언이다'

</details>

### Q-D2-215 · 2.6 · Intermediate · 분석 · doc-verified

A team built a 'gripper' variant set where each variant contains a full copy of the robot body plus its gripper. A body fix now requires editing three places. What design principle was violated?

> 팀이 'gripper' 배리언트 세트를 만들면서 각 배리언트에 로봇 본체 전체 사본과 그리퍼를 넣었습니다. 이제 본체 수정을 세 곳에서 해야 합니다. 어떤 설계 원칙을 어겼습니까?

- **A.** Common outside, differences inside / 공통은 밖, 차이만 안 ✅
  - [정답] 공통 내용은 배리언트 밖에, 다른 부분만 안에 둬야 합니다. 전체를 복사하면 중복이 생깁니다.
- **B.** Variants must hold only colors / 배리언트에는 색만 넣어야 한다
  - [오답 · 함정: 색 전용] 배리언트에는 어떤 오피니언이든 넣을 수 있습니다. 정답의 근거: 공통은 밖, 차이만 안에 둡니다.
- **C.** Each set may hold only two variants / 세트마다 배리언트는 둘만
  - [오답 · 함정: 개수 제한] 배리언트 개수 제한이 문제가 아닙니다. 정답의 근거: 공통은 밖, 차이만 안에 둡니다.
- **D.** Variants must be payloads / 배리언트는 페이로드여야 한다
  - [오답 · 함정: 페이로드] 페이로드 여부와 관계없는 중복 문제입니다. 정답의 근거: 공통은 밖, 차이만 안에 둡니다.

<details><summary>종합 해설</summary>

정답: A. 공통은 밖, 차이만 안에 둡니다.  
  
왜 그런가요?  
모든 배리언트에 공통인 내용(로봇 본체, 장착 플랜지)은 배리언트 '밖'에 두고, 다른 부분(그리퍼 형상)만 '안'에 둡니다. 각 배리언트에 전체 로봇을 복사해 넣으면 중복이 생깁니다.  
  
기억 팁: 차체는 하나, 바퀴만 교체.  
  
다시 볼 곳: 레슨 「배리언트 세트」 6단계 '설계 원칙: 공통은 밖, 차이만 안'

</details>

### Q-D2-216 · 2.6 · Intermediate · 적용 · doc-verified

A client must still be able to switch LOD after delivery. What should the team avoid when packaging the asset?

> 고객이 전달 후에도 LOD를 바꿀 수 있어야 합니다. 에셋을 묶을 때 팀이 피해야 할 것은 무엇입니까?

- **A.** Keeping LODs in a variant set / LOD를 배리언트 세트에 두기
  - [오답 · 함정: 배리언트] 배리언트 세트가 바로 LOD 선택을 가능하게 합니다.
- **B.** Setting a default LOD selection / 기본 LOD 선택을 정하기
  - [오답 · 함정: 기본 선택] 기본 선택을 정해 두는 것은 오히려 안전한 습관입니다.
- **C.** Flattening it before delivery / 전달 전에 평탄화하기 ✅
  - [정답] 평탄화하면 선택된 배리언트만 남고 나머지 대안이 사라지므로, 계속 골라야 하는 에셋은 평탄화해서 넘기면 안 됩니다.
- **D.** Using a .usdz package / .usdz 패키지 사용
  - [오답 · 함정: 패키지] 패키지 자체가 배리언트를 없애지는 않습니다. 정답의 근거: 선택이 필요한 에셋은 평탄화하지 않습니다.

<details><summary>종합 해설</summary>

정답: C. 선택이 필요한 에셋은 평탄화하지 않습니다.  
  
왜 그런가요?  
Flatten으로 단일 레이어를 만들면 현재 선택된 배리언트 내용만 구워지고 나머지 대안은 사라집니다. 대안을 계속 고를 수 있어야 하는 에셋은 평탄화해서 넘기면 안 됩니다.  
  
기억 팁: 메뉴판을 남겨 둬야 주문을 바꾼다.  
  
다시 볼 곳: 레슨 「배리언트 세트」 7단계 '평탄화하면 선택된 것만 남는다'

</details>

### Q-D2-217 · 2.6 · Intermediate · 분석 · doc-verified

A new robot asset shows no gripper at all in a shot. Its gripper variant set has three variants, and nobody authored a selection. What is the safest fix in the asset?

> 새 로봇 에셋이 샷에서 그리퍼를 전혀 보여 주지 않습니다. 그리퍼 배리언트 세트에 배리언트가 셋 있고 아무도 선택을 적지 않았습니다. 에셋에서 가장 안전한 해결책은 무엇입니까?

- **A.** A default selection in the asset / 에셋에 기본 선택을 적는다 ✅
  - [정답] 선택이 없으면 어떤 배리언트도 적용되지 않으므로 에셋 파일에서 기본 선택을 정해 두는 것이 안전합니다.
- **B.** Reorder so the wanted one is first / 원하는 것을 첫 번째로 정렬
  - [오답 · 함정: 첫 번째 자동] 첫 번째 배리언트가 자동으로 고르는 일은 없습니다.
- **C.** Flatten the asset / 에셋을 평탄화한다
  - [오답 · 함정: 평탄화] 선택 없이 평탄화하면 그리퍼가 계속 빠집니다. 정답의 근거: 에셋에 기본 선택을 정해 둡니다.
- **D.** Add a fourth empty variant / 빈 네 번째 배리언트를 추가
  - [오답 · 함정: 배리언트 추가] 배리언트를 늘려도 선택이 없으면 적용되지 않습니다.

<details><summary>종합 해설</summary>

정답: A. 에셋에 기본 선택을 정해 둡니다.  
  
왜 그런가요?  
어느 레이어에도 선택을 적지 않으면 그 세트의 어떤 배리언트도 적용되지 않습니다. 그래서 에셋 파일에서 기본 선택을 정해 두는 것이 안전합니다.  
  
기억 팁: 기본 주문을 미리 적어 두기.  
  
다시 볼 곳: 레슨 「배리언트 세트」 3단계 '선택이 없으면 아무 배리언트도 적용되지 않는다'

</details>

### Q-D2-218 · 2.6 · Intermediate · 적용 · doc-verified

Only the 'suction' gripper needs a vacuum cup mesh brought in from another file. Where should that reference live?

> 'suction' 그리퍼만 다른 파일에서 진공 컵 메시를 가져와야 합니다. 그 레퍼런스는 어디에 두어야 합니까?

- **A.** In a separate sublayer per gripper / 그리퍼마다 별도 서브레이어
  - [오답 · 함정: 서브레이어] 서브레이어는 대안 선택을 하지 못합니다. 정답의 근거: 차이 나는 부분은 그 배리언트 안에 둡니다.
- **B.** On the robot outside all variants / 모든 배리언트 밖의 로봇에
  - [오답 · 함정: 공통 위치] 밖에 두면 모든 그리퍼에 진공 컵이 붙습니다. 정답의 근거: 차이 나는 부분은 그 배리언트 안에 둡니다.
- **C.** In the shot's root layer / 샷의 루트 레이어에
  - [오답 · 함정: 샷] 에셋의 대안 구성은 에셋의 배리언트 안에 두는 것이 맞습니다.
- **D.** Inside the suction variant / suction 배리언트 안 ✅
  - [정답] 배리언트 안에는 레퍼런스도 넣을 수 있어, suction 배리언트 안에서만 진공 컵 메시를 레퍼런스할 수 있습니다.

<details><summary>종합 해설</summary>

정답: D. 차이 나는 부분은 그 배리언트 안에 둡니다.  
  
왜 그런가요?  
배리언트 안에는 어트리뷰트 값뿐 아니라 자식 프림, 레퍼런스, 페이로드 등 어떤 오피니언이든 넣을 수 있습니다. 예를 들어 suction 배리언트 안에서만 진공 컵 메시를 레퍼런스할 수 있습니다.  
  
기억 팁: 그 옵션에만 그 부품.  
  
다시 볼 곳: 레슨 「배리언트 세트」 4단계 '배리언트 안에는 무엇이든 넣을 수 있다'

</details>

### Q-D2-219 · 2.6 · Advanced · 분석 · 심화 · code-verified

A gripper variant set adds different child prims per variant, and the selection is switched. What does this code print?

> 그리퍼 배리언트 세트가 배리언트마다 다른 자식 프림을 추가하고 선택을 바꿉니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd
bench = Usd.Stage.CreateInMemory()
robot = bench.DefinePrim("/Robot")
gripper = robot.GetVariantSets().AddVariantSet("gripper")
for choice, child in [("suction", "/Robot/Cup"), ("finger", "/Robot/FingerL")]:
    gripper.AddVariant(choice)
    gripper.SetVariantSelection(choice)
    with gripper.GetVariantEditContext():
        bench.DefinePrim(child)
gripper.SetVariantSelection("suction")
a = [str(p.GetPath()) for p in bench.Traverse()]
gripper.SetVariantSelection("finger")
print(a, [str(p.GetPath()) for p in bench.Traverse()])
```

- **A.** ['/Robot', '/Robot/Cup'] ['/Robot', '/Robot/FingerL'] ✅
  - [정답] 선택된 배리언트의 자식만 Traverse()에 나타나고, 선택을 바꾸면 자식 구성도 바뀝니다.
- **B.** ['/Robot', '/Robot/Cup', '/Robot/FingerL'] twice / ['/Robot', '/Robot/Cup', '/Robot/FingerL'] 두 번
  - [오답 · 함정: 전부 보임] 선택되지 않은 배리언트의 프림은 보이지 않습니다. 정답의 근거: 선택된 배리언트의 자식만 보입니다.
- **C.** ['/Robot'] ['/Robot']
  - [오답 · 함정: 자식 불가] 배리언트 안에 자식 프림을 넣을 수 있습니다. 정답의 근거: 선택된 배리언트의 자식만 보입니다.
- **D.** ['/Robot', '/Robot/FingerL'] ['/Robot', '/Robot/Cup']
  - [오답 · 함정: 순서 뒤바뀜] 처음 선택은 suction이라 Cup이 먼저 보입니다.

<details><summary>종합 해설</summary>

정답: A. 선택된 배리언트의 자식만 보입니다.  
  
왜 그런가요?  
gripper 세트의 'suction' 배리언트에 /Robot/Cup이, 'finger' 배리언트에 /Robot/FingerL이 있다면, 선택에 따라 Traverse()에 나타나는 자식이 바뀝니다. 선택되지 않은 배리언트의 프림은 보이지 않습니다.  
  
기억 팁: 옵션을 바꾸면 부품도 바뀐다.  
  
다시 볼 곳: 레슨 「배리언트 세트」 5단계 '선택을 바꾸면 자식 프림 구성도 바뀐다'

</details>

### Q-D2-220 · 2.6 · Advanced · 분석 · 심화 · code-verified

A stage with a selected 'suction' gripper is flattened, and the result is opened. What does this code print?

> 'suction' 그리퍼가 선택된 스테이지를 평탄화하고 그 결과를 엽니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd
cellar = Usd.Stage.CreateInMemory()
bot = cellar.DefinePrim("/Robot")
grip = bot.GetVariantSets().AddVariantSet("gripper")
for opt, part in [("suction", "/Robot/Cup"), ("finger", "/Robot/FingerL")]:
    grip.AddVariant(opt)
    grip.SetVariantSelection(opt)
    with grip.GetVariantEditContext():
        cellar.DefinePrim(part)
grip.SetVariantSelection("suction")
baked = Usd.Stage.Open(cellar.Flatten())
print(baked.GetPrimAtPath("/Robot").GetVariantSets().GetNames(), [str(p.GetPath()) for p in baked.Traverse()])
```

- **A.** ['gripper'] ['/Robot', '/Robot/Cup', '/Robot/FingerL']
  - [오답 · 함정: 전부 유지] 선택되지 않은 대안은 평탄화로 사라집니다. 정답의 근거: 평탄화 = 선택된 것만 굽기입니다.
- **B.** ['gripper'] ['/Robot', '/Robot/Cup']
  - [오답 · 함정: 세트 유지] 평탄화 결과에는 배리언트 세트가 남지 않습니다. 정답의 근거: 평탄화 = 선택된 것만 굽기입니다.
- **C.** [] ['/Robot']
  - [오답 · 함정: 선택도 소실] 선택된 배리언트 내용은 구워져 남습니다. 정답의 근거: 평탄화 = 선택된 것만 굽기입니다.
- **D.** [] ['/Robot', '/Robot/Cup'] ✅
  - [정답] 평탄화하면 선택된 배리언트 내용만 구워지고 배리언트 세트와 나머지 대안은 사라집니다.

<details><summary>종합 해설</summary>

정답: D. 평탄화 = 선택된 것만 굽기입니다.  
  
왜 그런가요?  
Flatten으로 단일 레이어를 만들면 현재 선택된 배리언트 내용만 구워지고(baked) 나머지 대안은 사라집니다. Flatten 후에는 다른 배리언트를 선택할 수 없습니다.  
  
기억 팁: 구운 빵은 다시 반죽이 안 된다.  
  
다시 볼 곳: 레슨 「배리언트 세트」 7단계 '평탄화하면 선택된 것만 남는다'

</details>

### Q-D2-221 · 2.6 · Beginner · 기억 · doc-verified

In Python, what is a 'variant edit context' used for?

> Python에서 'variant edit context'는 무엇에 씁니까?

- **A.** Authoring inside one variant / 배리언트 안에 쓰기 ✅
  - [정답] Variant edit context는 Python에서 특정 배리언트 안에 오피니언을 작성하도록 하는 컨텍스트입니다.
- **B.** Deleting a variant set from a prim / 프림에서 배리언트 세트 삭제
  - [오답 · 함정: 삭제] 삭제 기능이 아닙니다. 정답의 근거: 편집 컨텍스트는 배리언트 안에 쓰기 위한 것입니다.
- **C.** Flattening the selected variant / 선택된 배리언트를 평탄화
  - [오답 · 함정: 평탄화] 평탄화와는 별개의 기능입니다. 정답의 근거: 편집 컨텍스트는 배리언트 안에 쓰기 위한 것입니다.
- **D.** Loading a payload inside a variant / 배리언트 안 페이로드 로드
  - [오답 · 함정: 로드] 로드 제어 기능이 아닙니다. 정답의 근거: 편집 컨텍스트는 배리언트 안에 쓰기 위한 것입니다.

<details><summary>종합 해설</summary>

정답: A. 편집 컨텍스트는 배리언트 안에 쓰기 위한 것입니다.  
  
왜 그런가요?  
Variant edit context는 Python에서 특정 배리언트 안에 오피니언을 작성하도록 하는 컨텍스트입니다.  
  
기억 팁: 그 옵션 상자 안에서 쓰기.  
  
다시 볼 곳: 레슨 「배리언트 세트」 핵심 용어

</details>

### Q-D2-222 · 2.6 · Beginner · 기억 · doc-verified

What is the difference between a variant set and a variant?

> 배리언트 세트와 배리언트의 차이는 무엇입니까?

- **A.** A variant groups sets of choices / 배리언트가 세트를 묶는다
  - [오답 · 함정: 정반대] 포함 관계가 뒤바뀌었습니다. 정답의 근거: 세트 = 대안 그룹, 배리언트 = 대안 하나입니다.
- **B.** They are two names for one thing / 같은 것의 두 이름
  - [오답 · 함정: 동의어] 세트와 그 안의 대안은 다른 단위입니다. 정답의 근거: 세트 = 대안 그룹, 배리언트 = 대안 하나입니다.
- **C.** Set = group; variant = one choice / 세트는 묶음, 배리언트는 하나 ✅
  - [정답] Variant set은 프림의 이름 있는 대안 그룹이고, Variant는 그 안의 대안 하나입니다.
- **D.** A set is a file; a variant is a prim / 세트는 파일, 배리언트는 프림
  - [오답 · 함정: 파일·프림] 둘 다 프림에 붙는 컴포지션 구조입니다. 정답의 근거: 세트 = 대안 그룹, 배리언트 = 대안 하나입니다.

<details><summary>종합 해설</summary>

정답: C. 세트 = 대안 그룹, 배리언트 = 대안 하나입니다.  
  
왜 그런가요?  
Variant set은 프림의 이름 있는 대안 그룹이고, Variant는 배리언트 세트 안의 대안 하나입니다.  
  
기억 팁: 줄과 칸.  
  
다시 볼 곳: 레슨 「배리언트 세트」 핵심 용어

</details>

### Q-D2-223 · 2.6 · Beginner · 적용 · doc-verified

Where should a sensible default gripper selection usually be authored?

> 적절한 기본 그리퍼 선택은 보통 어디에 작성해야 합니까?

- **A.** Only in each user's app settings / 사용자별 앱 설정에만
  - [오답 · 함정: 앱 설정] 선택은 앱 설정이 아니라 레이어 데이터입니다. 정답의 근거: 기본 선택은 에셋 파일에 둡니다.
- **B.** In the asset file / 에셋 파일 ✅
  - [정답] 에셋 파일에서 기본 선택을 정해 두고, 필요하면 씬 레이어에서 더 강한 오피니언으로 바꿉니다.
- **C.** Nowhere; the first variant is used / 아무 데도. 첫 배리언트가 쓰인다
  - [오답 · 함정: 첫 번째 자동] 선택이 없으면 첫 번째 배리언트도 적용되지 않습니다.
- **D.** In the session layer / 세션 레이어
  - [오답 · 함정: 세션] 세션 레이어는 저장되지 않는 임시 편집용입니다. 정답의 근거: 기본 선택은 에셋 파일에 둡니다.

<details><summary>종합 해설</summary>

정답: B. 기본 선택은 에셋 파일에 둡니다.  
  
왜 그런가요?  
에셋에서 기본 선택을 정하고, 씬 레이어에서 더 강한 오피니언으로 선택을 바꿀 수 있습니다. 선택이 없으면 아무 배리언트도 적용되지 않으므로 기본 선택을 정해 두는 것이 안전합니다.  
  
기억 팁: 기본 주문은 에셋에.  
  
다시 볼 곳: 레슨 「배리언트 세트」 2단계 '선택도 오피니언이다', 3단계 '선택이 없으면 아무 배리언트도 적용되지 않는다'

</details>

### Q-D2-224 · 2.6 · Beginner · 이해 · doc-verified

A prim has a 'color' set and an 'lod' set. Changing the color selection affects which set?

> 프림에 'color' 세트와 'lod' 세트가 있습니다. color 선택을 바꾸면 어느 세트에 영향을 줍니까?

- **A.** Neither until flattened / 평탄화 전엔 둘 다 아님
  - [오답 · 함정: 평탄화] 선택 변경은 바로 반영됩니다. 정답의 근거: 세트마다 선택은 독립적입니다.
- **B.** Both sets reset / 두 세트 모두 초기화
  - [오답 · 함정: 전체 초기화] 다른 세트의 선택은 바뀌지 않습니다. 정답의 근거: 세트마다 선택은 독립적입니다.
- **C.** Only the lod set / lod 세트만
  - [오답 · 함정: 엉뚱한 세트] 바꾼 세트는 color입니다. 정답의 근거: 세트마다 선택은 독립적입니다.
- **D.** Only the color set / color 세트만 ✅
  - [정답] 세트마다 선택이 따로라 color 선택을 바꿔도 lod 선택은 그대로입니다.

<details><summary>종합 해설</summary>

정답: D. 세트마다 선택은 독립적입니다.  
  
왜 그런가요?  
한 프림에 여러 배리언트 세트(그리퍼, 색상, LOD)를 둘 수 있고, 세트마다 한 번에 하나만 선택됩니다.  
  
기억 팁: 줄마다 따로 고른다.  
  
다시 볼 곳: 레슨 「배리언트 세트」 1단계 '배리언트 세트와 배리언트'

</details>

### Q-D2-225 · 2.6 · Beginner · 이해 · doc-verified

A vendor wants to send one robot that comes in three paint colors. Which approach is easiest to maintain?

> 공급사가 세 가지 도장 색으로 나오는 로봇 하나를 보내려 합니다. 관리하기 가장 쉬운 방법은 무엇입니까?

- **A.** Three sublayers stacked together / 함께 쌓은 서브레이어 셋
  - [오답 · 함정: 서브레이어] 서브레이어는 모두 겹쳐서 하나만 고를 수 없습니다.
- **B.** Three full copies of the robot file / 로봇 파일 전체 사본 셋
  - [오답 · 함정: 파일 복사] 사본마다 같은 수정을 반복해야 합니다. 정답의 근거: 대안은 배리언트 세트로 둡니다.
- **C.** One asset with a color variant set / 에셋 하나 + 색 배리언트 ✅
  - [정답] 옵션마다 차를 통째로 새로 만들지 않듯, 공통 본체는 하나로 두고 달라지는 색만 배리언트로 바꿉니다.
- **D.** A payload for each color / 색마다 페이로드
  - [오답 · 함정: 페이로드] 페이로드는 로드 제어용입니다. 정답의 근거: 대안은 배리언트 세트로 둡니다.

<details><summary>종합 해설</summary>

정답: C. 대안은 배리언트 세트로 둡니다.  
  
왜 그런가요?  
옵션마다 차를 통째로 새로 만들지 않고, 차체는 하나로 두고 달라지는 부품만 바꿔 끼웁니다. 배리언트 세트는 프림에 '선택 가능한 대안 묶음'을 붙이는 기능입니다.  
  
기억 팁: 차체 하나, 색 옵션.  
  
다시 볼 곳: 레슨 「배리언트 세트」 1단계 '배리언트 세트와 배리언트'

</details>

### Q-D2-226 · 2.6 · Intermediate · 분석 · doc-verified

A TD sets torque in the 'heavy' variant but sees no change. The asset's selection is 'light'. What is the most likely explanation?

> TD가 'heavy' 배리언트 안에 토크를 넣었지만 변화가 보이지 않습니다. 에셋의 선택은 'light'입니다. 가장 가능성 높은 설명은 무엇입니까?

- **A.** Variants can't hold attributes / 배리언트는 어트리뷰트를 못 담는다
  - [오답 · 함정: 내용 제한] 배리언트에는 어떤 오피니언이든 넣을 수 있습니다. 정답의 근거: 선택되지 않은 배리언트는 적용되지 않습니다.
- **B.** Its variant isn't selected / 그 배리언트가 선택되지 않았다 ✅
  - [정답] 선택되지 않은 배리언트의 내용은 보이지 않으므로, heavy를 선택해야 그 토크가 적용됩니다.
- **C.** Torque needs a time sample / 토크에 타임 샘플이 필요하다
  - [오답 · 함정: 샘플] 타임 샘플 여부가 원인이 아닙니다. 정답의 근거: 선택되지 않은 배리언트는 적용되지 않습니다.
- **D.** The heavy variant must be first / heavy가 첫 번째여야 한다
  - [오답 · 함정: 순서] 배리언트 순서는 선택과 관계없습니다. 정답의 근거: 선택되지 않은 배리언트는 적용되지 않습니다.

<details><summary>종합 해설</summary>

정답: B. 선택되지 않은 배리언트는 적용되지 않습니다.  
  
왜 그런가요?  
선택되지 않은 배리언트의 프림은 보이지 않습니다. 값을 확인하려면 해당 배리언트가 선택되어 있는지 먼저 봅니다.  
  
기억 팁: 고르지 않은 옵션은 장착 안 됨.  
  
다시 볼 곳: 레슨 「배리언트 세트」 2단계 '선택도 오피니언이다', 5단계 '선택을 바꾸면 자식 프림 구성도 바뀐다'

</details>

### Q-D2-227 · 2.6 · Intermediate · 적용 · doc-verified

An internal reviewer only needs a static snapshot of the 'finger' configuration and will never switch grippers. Is flattening acceptable here?

> 내부 리뷰어는 'finger' 구성의 정적 스냅숏만 필요하고 그리퍼를 바꿀 일이 없습니다. 여기서 평탄화해도 됩니까?

- **A.** Yes, if finger is selected first / 된다. finger를 먼저 선택한다면 ✅
  - [정답] 평탄화하면 현재 선택된 배리언트만 구워지므로, 대안이 필요 없는 스냅숏이라면 finger를 선택한 뒤 평탄화할 수 있습니다.
- **B.** No; flattening keeps no geometry / 안 된다. 평탄화는 형상을 안 남긴다
  - [오답 · 함정: 형상 소실] 선택된 배리언트의 내용은 구워져 남습니다. 정답의 근거: 대안이 필요 없으면 선택 후 평탄화할 수 있습니다.
- **C.** Yes; it keeps all grippers anyway / 된다. 어차피 모든 그리퍼가 남는다
  - [오답 · 함정: 전부 유지] 평탄화하면 선택되지 않은 대안은 사라집니다. 정답의 근거: 대안이 필요 없으면 선택 후 평탄화할 수 있습니다.
- **D.** No; flattening is never allowed / 안 된다. 평탄화는 항상 금지
  - [오답 · 함정: 전면 금지] 대안을 계속 골라야 하는 에셋만 평탄화하면 안 됩니다.

<details><summary>종합 해설</summary>

정답: A. 대안이 필요 없으면 선택 후 평탄화할 수 있습니다.  
  
왜 그런가요?  
Flatten으로 단일 레이어를 만들면 현재 선택된 배리언트 내용만 구워지고 나머지 대안은 사라집니다. 대안을 계속 고를 수 있어야 하는 에셋은 평탄화해서 넘기면 안 됩니다.  
  
기억 팁: 고를 일 없으면 구워도 된다.  
  
다시 볼 곳: 레슨 「배리언트 세트」 7단계 '평탄화하면 선택된 것만 남는다'

</details>

### Q-D2-228 · 2.6 · Intermediate · 분석 · doc-verified

Two shots reference the same robot asset. Shot A wants 'suction' and shot B wants 'finger'. A lead proposes editing the asset's selection before rendering each shot. What is the better approach?

> 두 샷이 같은 로봇 에셋을 레퍼런스합니다. 샷 A는 'suction', 샷 B는 'finger'를 원합니다. 리드가 샷을 렌더할 때마다 에셋 선택을 고치자고 합니다. 더 나은 방법은 무엇입니까?

- **A.** Keep editing the asset each time / 매번 에셋을 고친다
  - [오답 · 함정: 원본 수정] 두 샷이 같은 에셋을 공유해 서로의 결과를 망칩니다.
- **B.** Duplicate the asset for each shot / 샷마다 에셋 복제
  - [오답 · 함정: 복제] 복제하면 에셋 업데이트를 따로 관리해야 합니다. 정답의 근거: 선택은 각 샷 레이어에서 덮어씁니다.
- **C.** Each shot authors its own selection / 샷마다 선택 작성 ✅
  - [정답] 선택도 오피니언이라 각 샷 레이어에서 더 강한 선택을 적으면 에셋을 고치지 않고 샷마다 다르게 고를 수 있습니다.
- **D.** Flatten each shot's asset / 샷마다 에셋을 평탄화
  - [오답 · 함정: 평탄화] 평탄화하면 대안이 사라져 이후 변경이 어렵습니다. 정답의 근거: 선택은 각 샷 레이어에서 덮어씁니다.

<details><summary>종합 해설</summary>

정답: C. 선택은 각 샷 레이어에서 덮어씁니다.  
  
왜 그런가요?  
배리언트 '선택' 자체도 오피니언이라 에셋에서 기본 선택을 정하고, 씬 레이어에서 더 강한 오피니언으로 선택을 바꿀 수 있습니다.  
  
기억 팁: 주문은 테이블마다 따로.  
  
다시 볼 곳: 레슨 「배리언트 세트」 2단계 '선택도 오피니언이다'

</details>

### Q-D2-229 · 2.6 · Intermediate · 이해 · doc-verified

Why must a shared mounting flange sit outside the gripper variants?

> 공통 장착 플랜지를 그리퍼 배리언트 밖에 두어야 하는 이유는 무엇입니까?

- **A.** Variants cannot hold meshes / 배리언트는 메시를 못 담아서
  - [오답 · 함정: 메시 불가] 배리언트에는 어떤 오피니언이든 넣을 수 있습니다. 정답의 근거: 공통 부분은 배리언트 밖입니다.
- **B.** It is common to every variant / 모든 배리언트에 공통이라서 ✅
  - [정답] 공통 내용은 배리언트 밖에 두어야 중복 없이 한 곳만 고치면 됩니다. 공통 부분은 배리언트 밖입니다.
- **C.** Flanges must be payloads / 플랜지는 페이로드여야 해서
  - [오답 · 함정: 페이로드] 페이로드 여부와 관계없는 설계 원칙입니다. 정답의 근거: 공통 부분은 배리언트 밖입니다.
- **D.** Outside prims are stronger / 밖의 프림이 더 강해서
  - [오답 · 함정: 강도] 배치 위치를 강도 때문에 정하는 것이 아닙니다. 정답의 근거: 공통 부분은 배리언트 밖입니다.

<details><summary>종합 해설</summary>

정답: B. 공통 부분은 배리언트 밖입니다.  
  
왜 그런가요?  
모든 배리언트에 공통인 내용(로봇 본체, 장착 플랜지)은 배리언트 '밖'에 두고, 다른 부분(그리퍼 형상)만 '안'에 둡니다.  
  
기억 팁: 공통은 밖, 차이는 안.  
  
다시 볼 곳: 레슨 「배리언트 세트」 6단계 '설계 원칙: 공통은 밖, 차이만 안'

</details>

### Q-D2-230 · 2.6 · Intermediate · 적용 · doc-verified

A look-dev artist wants to check every paint option on a car asset in quick succession without editing files. What should they do?

> 룩데브 아티스트가 파일을 고치지 않고 자동차 에셋의 모든 도장 옵션을 빠르게 차례로 확인하려 합니다. 어떻게 해야 합니까?

- **A.** Switch the selection in turn / 도장 선택을 차례로 바꾼다 ✅
  - [정답] 배리언트 세트는 선택만 바꾸면 같은 에셋이 다른 모습이 되므로, 선택을 바꿔 가며 확인합니다.
- **B.** Open each color's file copy / 색별 파일 사본을 연다
  - [오답 · 함정: 사본] 사본이 필요 없습니다. 선택만 바꾸면 됩니다. 정답의 근거: 선택만 바꿔 대안을 확인합니다.
- **C.** Flatten once per color / 색마다 한 번씩 평탄화
  - [오답 · 함정: 평탄화] 평탄화는 확인용 전환 방법이 아닙니다. 정답의 근거: 선택만 바꿔 대안을 확인합니다.
- **D.** Reload payloads per color / 색마다 페이로드 다시 로드
  - [오답 · 함정: 페이로드] 로드 제어와 색 선택은 별개입니다. 정답의 근거: 선택만 바꿔 대안을 확인합니다.

<details><summary>종합 해설</summary>

정답: A. 선택만 바꿔 대안을 확인합니다.  
  
왜 그런가요?  
배리언트 세트(Variant Set)는 프림에 '선택 가능한 대안 묶음'을 붙이는 기능이며, 선택만 바꾸면 같은 에셋이 다른 모습이 됩니다.  
  
기억 팁: 옵션 버튼만 누르기.  
  
다시 볼 곳: 레슨 「배리언트 세트」 1단계 '배리언트 세트와 배리언트'

</details>

### Q-D2-231 · 2.6 · Advanced · 분석 · 심화 · code-verified

A color variant is authored but its selection is cleared afterward. What does this code print?

> 색 배리언트를 작성한 뒤 선택을 지웁니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
paint_shop = Usd.Stage.CreateInMemory()
body = paint_shop.DefinePrim("/Car/Body")
paint = body.GetVariantSets().AddVariantSet("paint")
paint.AddVariant("red")
paint.SetVariantSelection("red")
with paint.GetVariantEditContext():
    body.CreateAttribute("finish", Sdf.ValueTypeNames.String).Set("red")
paint.ClearVariantSelection()
print(body.GetAttribute("finish").Get(), repr(paint.GetVariantSelection()))
```

- **A.** red ''
  - [오답 · 함정: 작성 = 적용] 배리언트 안에 작성했어도 선택되지 않으면 적용되지 않습니다.
- **B.** None '' ✅
  - [정답] 선택이 없으면 그 세트의 어떤 배리언트도 적용되지 않아 값이 없고, 선택 문자열도 비어 있습니다.
- **C.** red 'red'
  - [오답 · 함정: 선택 유지] ClearVariantSelection으로 선택을 지웠습니다.
- **D.** None 'red'
  - [오답 · 함정: 선택만 남음] 선택 문자열도 지워져 비어 있습니다. 정답의 근거: 선택이 없으면 배리언트가 적용되지 않습니다.

<details><summary>종합 해설</summary>

정답: B. 선택이 없으면 배리언트가 적용되지 않습니다.  
  
왜 그런가요?  
어느 레이어에도 선택을 적지 않으면(폴백 선택도 없으면), 그 세트의 어떤 배리언트도 적용되지 않습니다. 첫 번째 배리언트가 자동으로 고르는 일도 없습니다.  
  
기억 팁: 주문서가 비면 접시도 빈다.  
  
다시 볼 곳: 레슨 「배리언트 세트」 3단계 '선택이 없으면 아무 배리언트도 적용되지 않는다'

</details>

### Q-D2-232 · 2.6 · Advanced · 분석 · 심화 · code-verified

An asset sets its default gripper to 'suction', and a stronger shot layer selects 'finger'. What does this code print?

> 에셋이 기본 그리퍼를 'suction'으로 정하고, 더 강한 샷 레이어가 'finger'를 선택합니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
shot_layer = Sdf.Layer.CreateAnonymous()
asset_layer = Sdf.Layer.CreateAnonymous()
st = Usd.Stage.CreateInMemory()
st.GetRootLayer().subLayerPaths = [shot_layer.identifier, asset_layer.identifier]
st.SetEditTarget(Usd.EditTarget(asset_layer))
arm = st.DefinePrim("/Arm")
grip = arm.GetVariantSets().AddVariantSet("gripper")
for v in ("suction", "finger"):
    grip.AddVariant(v)
grip.SetVariantSelection("suction")
st.SetEditTarget(Usd.EditTarget(shot_layer))
arm.GetVariantSets().GetVariantSet("gripper").SetVariantSelection("finger")
print(arm.GetVariantSets().GetVariantSelection("gripper"))
```

- **A.** suction
  - [오답 · 함정: 에셋 우선] 에셋의 기본 선택은 더 약한 레이어에 있어 샷 선택에 집니다.
- **B.** finger ✅
  - [정답] 배리언트 선택도 오피니언이라 더 강한 샷 레이어의 선택이 에셋의 기본 선택을 이깁니다.
- **C.** suction,finger
  - [오답 · 함정: 동시 선택] 한 세트에서는 하나만 선택됩니다. 정답의 근거: 선택은 더 강한 레이어가 이깁니다.
- **D.** empty string / 빈 문자열
  - [오답 · 함정: 충돌 무효] 선택 오피니언도 강도 규칙으로 하나가 정해집니다. 정답의 근거: 선택은 더 강한 레이어가 이깁니다.

<details><summary>종합 해설</summary>

정답: B. 선택은 더 강한 레이어가 이깁니다.  
  
왜 그런가요?  
배리언트 '선택' 자체도 오피니언(메타데이터)입니다. 에셋에서 기본 선택을 정하고, 씬 레이어에서 더 강한 오피니언으로 선택을 바꿀 수 있습니다.  
  
기억 팁: 샷 주문이 기본 주문을 이긴다.  
  
다시 볼 곳: 레슨 「배리언트 세트」 2단계 '선택도 오피니언이다'

</details>

### Q-D2-233 · 2.6 · Advanced · 분석 · doc-verified

A vendor delivers a flattened robot to a client who needs to choose between three grippers in their own pipeline. The client reports only one gripper exists. What happened, and what should the vendor send instead?

> 공급사가 자기 파이프라인에서 그리퍼 세 종류 중 고르려는 고객에게 평탄화한 로봇을 보냈습니다. 고객은 그리퍼가 하나뿐이라고 보고합니다. 무슨 일이 있었고 공급사는 무엇을 보내야 합니까?

- **A.** One was baked; send it unflattened / 하나만 구워짐. 원본 전달 ✅
  - [정답] 평탄화하면 선택된 배리언트만 구워지므로, 대안을 골라야 하는 고객에게는 배리언트 세트가 살아 있는 에셋을 보내야 합니다.
- **B.** The client must re-select variants / 고객이 배리언트를 다시 골라야 한다
  - [오답 · 함정: 재선택] 평탄화 결과에는 고를 대안이 남아 있지 않습니다. 정답의 근거: 선택이 필요한 고객에게는 평탄화하지 않은 에셋을 보냅니다.
- **C.** Send three flattened copies instead / 평탄화 사본 셋을 보낸다
  - [오답 · 함정: 사본 셋] 사본은 관리가 어렵고 고객 파이프라인의 선택 구조를 주지 못합니다.
- **D.** Convert the flattened file to .usda / 평탄화 파일을 .usda로 변환
  - [오답 · 함정: 포맷] 포맷을 바꿔도 사라진 대안은 돌아오지 않습니다. 정답의 근거: 선택이 필요한 고객에게는 평탄화하지 않은 에셋을 보냅니다.

<details><summary>종합 해설</summary>

정답: A. 선택이 필요한 고객에게는 평탄화하지 않은 에셋을 보냅니다.  
  
왜 그런가요?  
Flatten으로 단일 레이어를 만들면 현재 선택된 배리언트 내용만 구워지고(baked) 나머지 대안은 사라집니다. 대안을 계속 고를 수 있어야 하는 에셋은 평탄화해서 넘기면 안 됩니다.  
  
기억 팁: 메뉴판째 보내야 주문할 수 있다.  
  
다시 볼 곳: 레슨 「배리언트 세트」 7단계 '평탄화하면 선택된 것만 남는다'

</details>

### Q-D2-234 · 2.7 · Beginner · 이해 · doc-verified

An artist's value doesn't show, so they add an even stronger layer to force it. Why is this a poor fix?

> 아티스트의 값이 보이지 않자 더 강한 레이어를 추가해 강제로 보이게 합니다. 이것이 나쁜 해결책인 이유는 무엇입니까?

- **A.** It slows rendering by half / 렌더링을 절반으로 느리게 한다
  - [오답 · 함정: 성능] 성능이 아니라 원인 은폐가 문제입니다. 정답의 근거: 덮어쓰기는 진단이 아닙니다.
- **B.** Stronger layers are never allowed / 더 강한 레이어는 절대 허용되지 않는다
  - [오답 · 함정: 금지 규칙] 레이어 추가 자체가 금지된 것은 아닙니다. 진단 없이 덮는 것이 문제입니다.
- **C.** It hides the cause and adds clutter / 원인을 숨기고 설명 못 할 레이어를 늘린다 ✅
  - [정답] 무작정 레이어를 하나 더 추가해 덮어쓰면 원인이 숨겨질 뿐이고, 설명할 수 없는 레이어가 늘어납니다.
- **D.** It deletes the original value / 원래 값을 지운다
  - [오답 · 함정: 삭제] 덮어쓸 뿐 원래 값을 지우지 않습니다. 정답의 근거: 덮어쓰기는 진단이 아닙니다.

<details><summary>종합 해설</summary>

정답: C. 덮어쓰기는 진단이 아닙니다.  
  
왜 그런가요?  
값이 안 보일 때 더 강한 레이어를 하나 더 얹는 것은 원인을 숨길 뿐입니다. 무작정 레이어를 하나 더 추가해 덮어쓰면 설명할 수 없는 레이어가 늘어납니다.  
  
기억 팁: 옆에 전등 하나 더 달기 금지.  
  
다시 볼 곳: 레슨 「보이지 않는(예상과 다른) 오피니언 진단」 핵심 먼저: 3줄 요약

</details>

### Q-D2-235 · 2.7 · Beginner · 기억 · doc-verified

Which call lists, strongest first, every opinion contributing to a property?

> 어떤 프로퍼티에 기여하는 모든 오피니언을 강한 순서로 나열하는 호출은 무엇입니까?

- **A.** prim.GetChildren()
  - [오답 · 함정: 자식] 자식 프림 목록입니다. 정답의 근거: 오피니언 목록은 GetPropertyStack()입니다.
- **B.** attr.GetTimeSamples()
  - [오답 · 함정: 샘플 목록] 타임 샘플의 시간 목록일 뿐 오피니언 출처 목록이 아닙니다.
- **C.** stage.GetRootLayer()
  - [오답 · 함정: 루트 레이어] 루트 레이어 하나를 돌려줄 뿐입니다. 정답의 근거: 오피니언 목록은 GetPropertyStack()입니다.
- **D.** attr.GetPropertyStack() ✅
  - [정답] GetPropertyStack()으로 강한 순서의 오피니언 목록을 보면 대부분 원인이 드러납니다.

<details><summary>종합 해설</summary>

정답: D. 오피니언 목록은 GetPropertyStack()입니다.  
  
왜 그런가요?  
Python의 GetPrimStack(), GetPropertyStack(), GetResolveInfo()가 진단 도구입니다. GetPropertyStack()으로 강한 순서의 오피니언 목록을 확인합니다.  
  
기억 팁: 결재 라인 명단 보기.  
  
다시 볼 곳: 레슨 「보이지 않는(예상과 다른) 오피니언 진단」 6단계 '진단 도구', 핵심 먼저: 3줄 요약

</details>

### Q-D2-236 · 2.7 · Beginner · 이해 · doc-verified

What is the first check in the diagnosis order when a value is missing?

> 값이 보이지 않을 때 진단 순서의 첫 확인은 무엇입니까?

- **A.** Check the renderer and display settings / 렌더러와 디스플레이 설정 확인
  - [오답 · 함정: 렌더] 렌더 설정은 오피니언 진단 순서에 없습니다. 정답의 근거: 첫 단계는 대상 확인입니다.
- **B.** Add a stronger override layer / 더 강한 오버라이드 레이어 추가
  - [오답 · 함정: 덮어쓰기] 덮어쓰기는 진단이 아니라 원인을 숨기는 일입니다. 정답의 근거: 첫 단계는 대상 확인입니다.
- **C.** Confirm the exact target first / 정확한 대상부터 확인 ✅
  - [정답] 먼저 어떤 프림 경로의, 어떤 프로퍼티가, 어느 레이어에서, 어떤 값이어야 하는지 대상을 확인합니다.
- **D.** Re-save every layer in the stack / 스택의 모든 레이어를 다시 저장
  - [오답 · 함정: 재저장] 강도는 저장 시각과 무관해 재저장으로 풀리지 않습니다.

<details><summary>종합 해설</summary>

정답: C. 첫 단계는 대상 확인입니다.  
  
왜 그런가요?  
먼저 대상 확인: 어떤 프림 경로의, 어떤 프로퍼티가, 어느 레이어에서, 어떤 값이어야 하는가? 그다음 레이어 참여를 확인합니다.  
  
기억 팁: 차단기보다 먼저 어느 전구인지.  
  
다시 볼 곳: 레슨 「보이지 않는(예상과 다른) 오피니언 진단」 2단계 '대상과 레이어 참여 확인', 핵심 먼저: 3줄 요약

</details>

### Q-D2-237 · 2.7 · Beginner · 기억 · doc-verified

What extra information does GetResolveInfo() provide?

> GetResolveInfo()는 어떤 추가 정보를 줍니까?

- **A.** The render time of the prim in seconds / 초 단위의 프림 렌더 시간
  - [오답 · 함정: 렌더] 렌더 정보와 관계없습니다. 정답의 근거: GetResolveInfo()는 값의 출처 종류를 알려 줍니다.
- **B.** The file size of each contributing layer / 기여하는 레이어별 파일 크기
  - [오답 · 함정: 크기] 파일 크기 정보는 주지 않습니다. 정답의 근거: GetResolveInfo()는 값의 출처 종류를 알려 줍니다.
- **C.** Who last saved the strongest layer / 가장 강한 레이어를 마지막에 저장한 사람
  - [오답 · 함정: 작성자] 저장한 사람 정보는 주지 않습니다. 정답의 근거: GetResolveInfo()는 값의 출처 종류를 알려 줍니다.
- **D.** Where the resolved value came from / 해석된 값의 출처 종류 ✅
  - [정답] GetResolveInfo()는 값이 기본값에서 왔는지, 타임 샘플에서 왔는지 같은 출처 종류도 알려 줍니다.

<details><summary>종합 해설</summary>

정답: D. GetResolveInfo()는 값의 출처 종류를 알려 줍니다.  
  
왜 그런가요?  
GetResolveInfo()는 값이 기본값에서 왔는지, 타임 샘플에서 왔는지 같은 출처 종류도 알려 줍니다. Resolve info는 기본값/타임 샘플/폴백 중 어디서 왔는지 알려 주는 정보입니다.  
  
기억 팁: 어디서 왔니?  
  
다시 볼 곳: 레슨 「보이지 않는(예상과 다른) 오피니언 진단」 6단계 '진단 도구'

</details>

### Q-D2-238 · 2.7 · Beginner · 이해 · doc-verified

An override was written to /World/Robbot instead of /World/Robot. What happens?

> 오버라이드를 /World/Robot 대신 /World/Robbot에 적었습니다. 어떻게 됩니까?

- **A.** USD fixes the typo automatically on open / 열 때 USD가 오타를 자동으로 고친다
  - [오답 · 함정: 자동 수정] USD는 경로를 추측해 고치지 않습니다. 정답의 근거: 오타 over는 조용히 새 스펙을 만들 뿐입니다.
- **B.** A stray spec; the robot is unchanged / 엉뚱한 스펙만 생기고 로봇은 그대로 ✅
  - [정답] 경로를 잘못 적은 over는 오류 없이 정의되지 않은 새 프림 스펙을 만들 뿐이라 원래 프림은 바뀌지 않습니다.
- **C.** The stage refuses to open with an error / 스테이지가 오류를 내며 열리지 않는다
  - [오답 · 함정: 열기 실패] 오류 없이 열리기 때문에 더 알아채기 어렵습니다. 정답의 근거: 오타 over는 조용히 새 스펙을 만들 뿐입니다.
- **D.** The robot gets the value anyway / 비슷한 경로라서 로봇이 어쨌든 그 값을 받는다
  - [오답 · 함정: 유사 경로] 다른 경로의 오피니언은 로봇에 적용되지 않습니다. 정답의 근거: 오타 over는 조용히 새 스펙을 만들 뿐입니다.

<details><summary>종합 해설</summary>

정답: B. 오타 over는 조용히 새 스펙을 만들 뿐입니다.  
  
왜 그런가요?  
경로를 잘못 적은 over는 오류 없이 정의되지 않은 새 프림 스펙을 만들 뿐이라, 원래 프림은 바뀌지 않습니다.  
  
기억 팁: 엉뚱한 집 문에 붙인 메모.  
  
다시 볼 곳: 레슨 「보이지 않는(예상과 다른) 오피니언 진단」 5단계 '질의 시간과 경로/활성 상태'

</details>

### Q-D2-239 · 2.7 · Intermediate · 분석 · doc-verified

A shading fix lives inside a payload that the reviewer's stage opened with LoadNone. Which diagnosis step finds this?

> 셰이딩 수정이 리뷰어가 LoadNone으로 연 스테이지의 페이로드 안에 있습니다. 어떤 진단 단계에서 찾을 수 있습니까?

- **A.** Edit target / 편집 대상
  - [오답 · 함정: 편집 대상] 편집 대상은 엉뚱한 레이어에 썼는지 봅니다. 정답의 근거: 언로드된 페이로드는 로드 상태 단계에서 찾습니다.
- **B.** Query time / 질의 시간
  - [오답 · 함정: 시간] 질의 시간은 Default와 타임 샘플 차이를 봅니다. 정답의 근거: 언로드된 페이로드는 로드 상태 단계에서 찾습니다.
- **C.** Load state / 로드 상태 ✅
  - [정답] 로드 상태 단계에서 오피니언이 언로드된 페이로드 안에 있지 않은지 확인합니다.
- **D.** Path typo / 경로 오타
  - [오답 · 함정: 경로] 경로 오타 단계는 프림 경로가 맞는지 봅니다. 정답의 근거: 언로드된 페이로드는 로드 상태 단계에서 찾습니다.

<details><summary>종합 해설</summary>

정답: C. 언로드된 페이로드는 로드 상태 단계에서 찾습니다.  
  
왜 그런가요?  
로드 상태: 오피니언이 언로드된 페이로드 안에 있지 않은가? 배리언트: 오피니언이 선택되지 않은 배리언트 안에 있지 않은가?  
  
기억 팁: 차단기가 내려가 있나.  
  
다시 볼 곳: 레슨 「보이지 않는(예상과 다른) 오피니언 진단」 3단계 '로드 상태와 배리언트'

</details>

### Q-D2-240 · 2.7 · Intermediate · 분석 · doc-verified

A value was keyed with time samples, but a QA script reads it with Get() and no time and reports 'missing'. Which step explains this?

> 값을 타임 샘플로 키했는데 QA 스크립트가 시간 없이 Get()으로 읽고 '없음'으로 보고합니다. 어떤 단계가 이를 설명합니까?

- **A.** Layer participation check / 레이어 참여
  - [오답 · 함정: 참여] 레이어는 스테이지에 포함되어 있습니다. 문제는 질의 시간입니다.
- **B.** Query time / 질의 시간 ✅
  - [정답] 타임 샘플로 썼는데 Default 시간으로 조회하면 값이 보이지 않을 수 있습니다.
- **C.** Variant selection check / 배리언트 선택
  - [오답 · 함정: 배리언트] 배리언트와 관계없는 증상입니다. 정답의 근거: Default 질의와 타임 샘플 차이는 질의 시간 단계입니다.
- **D.** Payload load state / 로드 상태
  - [오답 · 함정: 로드] 페이로드와 관계없는 증상입니다. 정답의 근거: Default 질의와 타임 샘플 차이는 질의 시간 단계입니다.

<details><summary>종합 해설</summary>

정답: B. Default 질의와 타임 샘플 차이는 질의 시간 단계입니다.  
  
왜 그런가요?  
질의 시간: 타임 샘플로 썼는데 Default 시간으로 조회하거나, 더 강한 기본값이 가리고 있지 않은가?  
  
기억 팁: 언제를 물었는지 확인.  
  
다시 볼 곳: 레슨 「보이지 않는(예상과 다른) 오피니언 진단」 5단계 '질의 시간과 경로/활성 상태'

</details>

### Q-D2-241 · 2.7 · Intermediate · 적용 · doc-verified

A layout fix isn't showing. The shot's subLayers list contains 'layuot.usda' while the file is named layout.usda. Which step catches this?

> 레이아웃 수정이 보이지 않습니다. 샷의 subLayers 목록에는 'layuot.usda'가 있지만 파일 이름은 layout.usda입니다. 어떤 단계에서 잡힙니까?

- **A.** Layer participation / 레이어 참여 ✅
  - [정답] 레이어 참여 단계에서 서브레이어 목록, 레퍼런스 경로 오타, 에셋 경로 해석 실패를 확인합니다.
- **B.** Stronger opinion check / 더 강한 오피니언
  - [오답 · 함정: 강도] 레이어가 아예 참여하지 않았으므로 강도 문제가 아닙니다.
- **C.** Query time check / 질의 시간
  - [오답 · 함정: 시간] 시간과 관계없는 경로 문제입니다. 정답의 근거: 경로 오타로 빠진 레이어는 레이어 참여 단계입니다.
- **D.** Variant selection check / 배리언트 선택
  - [오답 · 함정: 배리언트] 배리언트와 관계없습니다. 정답의 근거: 경로 오타로 빠진 레이어는 레이어 참여 단계입니다.

<details><summary>종합 해설</summary>

정답: A. 경로 오타로 빠진 레이어는 레이어 참여 단계입니다.  
  
왜 그런가요?  
레이어 참여: 그 레이어가 실제로 스테이지에 포함되어 있나? 서브레이어 목록, 레퍼런스 경로 오타, 에셋 경로 해석 실패를 확인합니다.  
  
기억 팁: 전선이 꽂혀 있나.  
  
다시 볼 곳: 레슨 「보이지 않는(예상과 다른) 오피니언 진단」 2단계 '대상과 레이어 참여 확인'

</details>

### Q-D2-242 · 2.7 · Intermediate · 분석 · doc-verified

GetPropertyStack() for /Cell/Robot.speed lists safety.usda first and your layout.usda second. Your value is 0.5 but the stage shows 0.25. What is the cause?

> /Cell/Robot.speed의 GetPropertyStack()에 safety.usda가 첫 번째, 내 layout.usda가 두 번째로 나옵니다. 내 값은 0.5인데 스테이지는 0.25입니다. 원인은 무엇입니까?

- **A.** The stack is weakest first / 스택은 약한 것부터 나온다
  - [오답 · 함정: 순서 오해] 프로퍼티 스택은 강한 순서입니다. 정답의 근거: 스택 첫 번째가 가장 강한 오피니언입니다.
- **B.** layout.usda failed to load / layout.usda 레이어 로드 실패
  - [오답 · 함정: 로드 실패] 스택에 나온다면 레이어는 참여하고 있습니다. 정답의 근거: 스택 첫 번째가 가장 강한 오피니언입니다.
- **C.** The two values are averaged / 두 값을 평균 낸다
  - [오답 · 함정: 평균] USD는 평균 내지 않습니다. 정답의 근거: 스택 첫 번째가 가장 강한 오피니언입니다.
- **D.** safety.usda is stronger / safety.usda가 더 강하다 ✅
  - [정답] 프로퍼티 스택은 강한 순서이므로 첫 번째인 safety.usda의 값이 이깁니다.

<details><summary>종합 해설</summary>

정답: D. 스택 첫 번째가 가장 강한 오피니언입니다.  
  
왜 그런가요?  
더 강한 오피니언: 더 강한 레이어/아크에 같은 프로퍼티 오피니언이 있지 않은가? attr.GetPropertyStack()으로 강한 순서의 오피니언 목록을 확인합니다.  
  
기억 팁: 명단 맨 위가 결재권자.  
  
다시 볼 곳: 레슨 「보이지 않는(예상과 다른) 오피니언 진단」 4단계 '더 강한 오피니언과 편집 대상', 핵심 먼저: 3줄 요약

</details>

### Q-D2-243 · 2.7 · Intermediate · 적용 · doc-verified

A prim and all its children vanished from the viewer after a review session, though no data was deleted. Which check should come first in the path/active step?

> 리뷰 세션 뒤 프림과 그 자식이 모두 뷰어에서 사라졌지만 데이터는 지워지지 않았습니다. 경로/활성 단계에서 무엇을 먼저 확인해야 합니까?

- **A.** Whether the layer was renamed / 레이어 이름이 바뀌었는지
  - [오답 · 함정: 이름] 자식까지 통째로 사라진 증상과 먼 원인입니다. 정답의 근거: 자식까지 사라지면 active를 먼저 봅니다.
- **B.** Whether the file is .usdc / 파일이 .usdc인지
  - [오답 · 함정: 포맷] 포맷은 프림의 활성 여부와 관계없습니다. 정답의 근거: 자식까지 사라지면 active를 먼저 봅니다.
- **C.** Whether timeCodesPerSecond is 24 / timeCodesPerSecond가 24인지
  - [오답 · 함정: 시간] 시간 설정은 프림을 사라지게 하지 않습니다. 정답의 근거: 자식까지 사라지면 active를 먼저 봅니다.
- **D.** Whether active = false was authored / active = false가 작성됐는지 ✅
  - [정답] 경로/활성 상태 단계에서 프림 경로 오타, active = false, 인스턴스 프록시 편집 시도 등을 확인합니다.

<details><summary>종합 해설</summary>

정답: D. 자식까지 사라지면 active를 먼저 봅니다.  
  
왜 그런가요?  
경로/활성 상태: 프림 경로 오타, active = false, 인스턴스 프록시 편집 시도 등을 확인합니다. active = false이면 프림과 하위 계층이 합성 결과에서 비활성화됩니다.  
  
기억 팁: 스위치가 꺼졌나.  
  
다시 볼 곳: 레슨 「보이지 않는(예상과 다른) 오피니언 진단」 5단계 '질의 시간과 경로/활성 상태'

</details>

### Q-D2-244 · 2.7 · Advanced · 분석 · 심화 · code-verified

A safety override was typed with a misspelled path. What does this code print?

> 안전 오버라이드를 경로 오타로 적었습니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
plant = Usd.Stage.CreateInMemory()
plant.DefinePrim("/Cell/Robot").CreateAttribute("speed", Sdf.ValueTypeNames.Double).Set(1.0)
plant.OverridePrim("/Cell/Robbot").CreateAttribute("speed", Sdf.ValueTypeNames.Double).Set(0.2)
print(plant.GetAttributeAtPath("/Cell/Robot.speed").Get(), plant.GetPrimAtPath("/Cell/Robbot").IsDefined())
```

- **A.** 0.2 True
  - [오답 · 함정: 오타 무시] USD는 오타를 고치지 않으며 over는 정의를 만들지 않습니다.
- **B.** 0.2 False
  - [오답 · 함정: 자동 연결] 다른 경로의 오피니언은 원래 프림에 적용되지 않습니다.
- **C.** 1.0 True
  - [오답 · 함정: 정의됨] over만 있는 프림은 정의된(defined) 프림이 아닙니다.
- **D.** 1.0 False ✅
  - [정답] 오타 경로의 over는 정의되지 않은 새 프림 스펙을 만들 뿐이라 원래 로봇 값은 1.0 그대로이고, 오타 프림은 정의되지 않은 상태입니다.

<details><summary>종합 해설</summary>

정답: D. 오타 over는 원래 프림을 바꾸지 않습니다.  
  
왜 그런가요?  
경로를 잘못 적은 over는 오류 없이 정의되지 않은 새 프림 스펙을 만들 뿐이라, 원래 프림은 바뀌지 않습니다.  
  
기억 팁: 엉뚱한 주소의 포스트잇.  
  
다시 볼 곳: 레슨 「보이지 않는(예상과 다른) 오피니언 진단」 5단계 '질의 시간과 경로/활성 상태'

</details>

### Q-D2-245 · 2.7 · Advanced · 분석 · 심화 · code-verified

A diagnostician checks where a cube's size comes from before and after authoring it. What does this code print?

> 진단 담당자가 큐브 size가 어디서 오는지 작성 전후로 확인합니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, UsdGeom
lab = Usd.Stage.CreateInMemory()
size = UsdGeom.Cube.Define(lab, "/Lab/Block").GetSizeAttr()
before = str(size.GetResolveInfo().GetSource()).split("Source")[-1]
size.Set(4.0)
after = str(size.GetResolveInfo().GetSource()).split("Source")[-1]
print(before, after)
```

- **A.** Default Default
  - [오답 · 함정: 폴백 = 기본값] 작성 전 값은 레이어의 기본값이 아니라 스키마 폴백입니다.
- **B.** Fallback Default ✅
  - [정답] 작성 전에는 스키마 폴백에서, 시간 없이 값을 작성한 뒤에는 기본값에서 옵니다. GetResolveInfo()가 출처 종류를 알려 줍니다.
- **C.** Fallback TimeSamples
  - [오답 · 함정: 샘플 착각] 시간 없이 Set했으므로 타임 샘플이 아니라 기본값입니다.
- **D.** None Default
  - [오답 · 함정: 출처 없음] 작성 전에도 폴백이라는 출처가 있습니다. 정답의 근거: Resolve info로 폴백·기본값·샘플을 구분합니다.

<details><summary>종합 해설</summary>

정답: B. Resolve info로 폴백·기본값·샘플을 구분합니다.  
  
왜 그런가요?  
GetResolveInfo()는 값이 기본값에서 왔는지, 타임 샘플에서 왔는지 같은 출처 종류도 알려 줍니다. Resolve info는 기본값/타임 샘플/폴백 중 어디서 왔는지 알려 주는 정보입니다.  
  
기억 팁: 출처 꼬리표 읽기.  
  
다시 볼 곳: 레슨 「보이지 않는(예상과 다른) 오피니언 진단」 6단계 '진단 도구'

</details>

### Q-D2-246 · 2.7 · Advanced · 분석 · doc-verified

A fix to /Cell/Arm.torque doesn't appear. Findings: the layer is in subLayers; no payloads; the opinion sits in the 'heavy' variant while the selection is 'light'. A teammate wants to add a stronger override layer. What is the right resolution?

> /Cell/Arm.torque 수정이 보이지 않습니다. 조사 결과: 레이어는 subLayers에 있고, 페이로드는 없으며, 오피니언은 'heavy' 배리언트 안에 있는데 선택은 'light'입니다. 동료는 더 강한 오버라이드 레이어를 추가하자고 합니다. 올바른 해결은 무엇입니까?

- **A.** Re-save the variant layer / 배리언트 레이어를 다시 저장
  - [오답 · 함정: 재저장] 저장 시각은 결과를 바꾸지 않습니다. 정답의 근거: 원인(미선택 배리언트)을 고칩니다.
- **B.** Add the stronger layer as proposed / 제안대로 더 강한 레이어 추가
  - [오답 · 함정: 덮어쓰기] 레이어를 더 얹으면 원인이 숨겨지고 설명할 수 없는 레이어가 늘어납니다.
- **C.** Fix the variant selection / 배리언트 선택을 고친다 ✅
  - [정답] 원인은 선택되지 않은 배리언트입니다. 덮어쓰기는 원인을 숨길 뿐이므로 의도한 배리언트를 선택하거나 오피니언 위치를 바로잡습니다.
- **D.** Open the stage with LoadNone / LoadNone으로 스테이지 열기
  - [오답 · 함정: 로드] 페이로드가 없으므로 로드 정책은 관계없습니다. 정답의 근거: 원인(미선택 배리언트)을 고칩니다.

<details><summary>종합 해설</summary>

정답: C. 원인(미선택 배리언트)을 고칩니다.  
  
왜 그런가요?  
값이 안 보일 때 더 강한 레이어를 하나 더 얹는 것은 원인을 숨길 뿐입니다. 진단 순서에서 배리언트 단계는 오피니언이 선택되지 않은 배리언트 안에 있지 않은지 확인합니다.  
  
기억 팁: 전구를 고치지, 전등을 더 달지 않는다.  
  
다시 볼 곳: 레슨 「보이지 않는(예상과 다른) 오피니언 진단」 3단계 '로드 상태와 배리언트', 핵심 먼저: 3줄 요약

</details>

### Q-D2-247 · 2.7 · Beginner · 기억 · doc-verified

A debugging checklist tells you to 'inspect the property stack' of an attribute. What will you be looking at?

> 디버깅 체크리스트가 어트리뷰트의 'property stack'을 살펴보라고 합니다. 무엇을 보게 됩니까?

- **A.** Its opinion sources, strongest first / 오피니언을 준 위치 목록(강한 순) ✅
  - [정답] property stack은 그 프로퍼티에 오피니언을 준 위치 목록이며 강한 순서로 나옵니다.
- **B.** Its time samples in playback order / 재생 순서로 늘어선 타임 샘플
  - [오답 · 함정: 샘플 목록] 타임 샘플 목록은 GetTimeSamples()가 주는 정보입니다.
- **C.** The child prims that share the name / 같은 이름을 가진 자식 프림들
  - [오답 · 함정: 자식] 자식 프림 목록과 관계없습니다. 정답의 근거: property stack = 오피니언 출처 목록(강한 순)입니다.
- **D.** Its saved file history, newest first / 최신순으로 정렬된 파일 저장 이력
  - [오답 · 함정: 이력] 저장 이력이 아니라 합성에 기여한 오피니언 목록입니다. 정답의 근거: property stack = 오피니언 출처 목록(강한 순)입니다.

<details><summary>종합 해설</summary>

정답: A. property stack = 오피니언 출처 목록(강한 순)입니다.  
  
왜 그런가요?  
property stack은 그 프로퍼티에 오피니언을 준 위치 목록(강한 순)입니다. GetPropertyStack()으로 강한 순서의 오피니언 목록을 보면 대부분 원인이 드러납니다.  
  
기억 팁: 명단 맨 위가 이긴다.  
  
다시 볼 곳: 레슨 「보이지 않는(예상과 다른) 오피니언 진단」 시험 영어, 핵심 먼저: 3줄 요약

</details>

### Q-D2-248 · 2.7 · Beginner · 기억 · doc-verified

An exam item describes 'an unexpected opinion' on a light's intensity. What is it talking about?

> 시험 문항이 조명 intensity의 'unexpected opinion'을 설명합니다. 무엇을 말하는 것입니까?

- **A.** A comment left by a reviewer in the file / 리뷰어가 파일에 남긴 주석
  - [오답 · 함정: 주석] 주석이 아니라 합성된 값에 관한 표현입니다. 정답의 근거: unexpected opinion = 예상과 다른 오피니언입니다.
- **B.** A value that differs from what you expected / 예상과 다른 오피니언(값) ✅
  - [정답] unexpected opinion은 예상과 다른 오피니언입니다. 이런 상황은 진단 순서대로 원인을 찾아야 합니다.
- **C.** A schema attribute that has no type at all / 타입이 전혀 없는 스키마 어트리뷰트
  - [오답 · 함정: 타입] 타입 문제를 뜻하는 표현이 아닙니다. 정답의 근거: unexpected opinion = 예상과 다른 오피니언입니다.
- **D.** A layer that was saved without permission / 권한 없이 저장된 레이어
  - [오답 · 함정: 권한] 파일 권한과 관계없는 표현입니다. 정답의 근거: unexpected opinion = 예상과 다른 오피니언입니다.

<details><summary>종합 해설</summary>

정답: B. unexpected opinion = 예상과 다른 오피니언입니다.  
  
왜 그런가요?  
unexpected opinion은 예상과 다른 오피니언입니다. 대상 → 레이어 참여 → 로드 → 배리언트 → 더 강한 오피니언 → 편집 대상 → 질의 시간 → 경로/활성 순서로 확인합니다.  
  
기억 팁: 예상 밖 값 = 진단 시작 신호.  
  
다시 볼 곳: 레슨 「보이지 않는(예상과 다른) 오피니언 진단」 시험 영어, 핵심 먼저: 3줄 요약

</details>

### Q-D2-249 · 2.7 · Beginner · 이해 · doc-verified

In the 'bulb won't turn on' analogy, what does hanging a second lamp next to it correspond to in USD?

> '전구가 안 켜질 때' 비유에서 옆에 전등을 하나 더 다는 것은 USD에서 무엇에 해당합니까?

- **A.** Selecting the intended variant again / 의도한 배리언트를 다시 선택하기
  - [오답 · 함정: 원인 수정] 원인을 바로잡는 행동이지 덮는 행동이 아닙니다. 정답의 근거: 전등 추가 = 더 강한 레이어로 덮기입니다.
- **B.** Checking the property stack in order / 프로퍼티 스택을 순서대로 확인하기
  - [오답 · 함정: 점검] 그것은 차단기부터 차례로 확인하는 진단에 해당합니다. 정답의 근거: 전등 추가 = 더 강한 레이어로 덮기입니다.
- **C.** Covering it with a stronger layer / 더 강한 레이어로 값을 덮기 ✅
  - [정답] 옆에 전등을 더 달면 방은 밝아져도 원래 전구가 왜 안 켜지는지 모르듯, 더 강한 레이어는 원인을 숨길 뿐입니다.
- **D.** Loading the payload that held the fix / 수정이 든 페이로드를 로드하기
  - [오답 · 함정: 로드] 로드 상태를 바로잡는 원인 수정입니다. 정답의 근거: 전등 추가 = 더 강한 레이어로 덮기입니다.

<details><summary>종합 해설</summary>

정답: C. 전등 추가 = 더 강한 레이어로 덮기입니다.  
  
왜 그런가요?  
전구가 안 켜진다고 옆에 전등을 하나 더 달면 방은 밝아지지만, 원래 전구가 왜 안 켜지는지는 모릅니다. 값이 안 보일 때 더 강한 레이어를 하나 더 얹는 것은 원인을 숨길 뿐입니다.  
  
기억 팁: 전등 추가 말고 전선 확인.  
  
다시 볼 곳: 레슨 「보이지 않는(예상과 다른) 오피니언 진단」 쉬운 비유: 전구가 안 켜질 때, 핵심 먼저: 3줄 요약

</details>

### Q-D2-250 · 2.7 · Beginner · 기억 · doc-verified

A lead prefers a GUI over Python for opinion diagnosis. Which tool area does the lesson name?

> 리드가 오피니언 진단에 Python보다 GUI를 선호합니다. 레슨이 소개하는 도구 영역은 무엇입니까?

- **A.** usdview Layer Stack panels / usdview 레이어 스택 패널 ✅
  - [정답] usdview의 Layer Stack / Composition 패널이 GUI 진단 도구이고, Python으로는 GetPrimStack() 등을 씁니다.
- **B.** The operating system's file properties / 운영체제 탐색기의 파일 속성 창
  - [오답 · 함정: 파일 속성] 파일 속성으로는 합성 결과의 오피니언 출처를 볼 수 없습니다.
- **C.** A text diff of two rendered images / 두 렌더 이미지의 텍스트 비교 결과
  - [오답 · 함정: 이미지 비교] 이미지 비교는 어느 레이어가 이겼는지 알려 주지 않습니다.
- **D.** The render farm's job queue screen / 렌더 팜 작업 대기열 관리 화면
  - [오답 · 함정: 렌더 팜] 작업 대기열은 오피니언 진단과 관계없습니다. 정답의 근거: GUI 진단은 usdview 패널입니다.

<details><summary>종합 해설</summary>

정답: A. GUI 진단은 usdview 패널입니다.  
  
왜 그런가요?  
usdview의 Layer Stack / Composition 패널, 또는 Python의 GetPrimStack(), GetPropertyStack(), GetResolveInfo()가 진단 도구입니다.  
  
기억 팁: 보는 창은 usdview.  
  
다시 볼 곳: 레슨 「보이지 않는(예상과 다른) 오피니언 진단」 6단계 '진단 도구'

</details>

### Q-D2-251 · 2.7 · Beginner · 이해 · doc-verified

You confirmed the target and that the layer participates in the stage. Which check comes next in the lesson's order?

> 대상을 확인했고 레이어가 스테이지에 참여하는 것도 확인했습니다. 레슨 순서에서 다음 확인은 무엇입니까?

- **A.** Query time of the value read / 값을 읽은 질의 시간
  - [오답 · 함정: 순서 착각] 질의 시간은 편집 대상 다음, 거의 마지막 단계입니다.
- **B.** Load state of payloads / 페이로드 로드 상태 ✅
  - [정답] 순서는 대상 → 레이어 참여 → 로드 → 배리언트 → 더 강한 오피니언입니다. 레이어 참여 다음은 로드 상태입니다.
- **C.** Path typos and active state / 경로 오타와 활성 상태
  - [오답 · 함정: 마지막 단계] 경로/활성은 마지막 단계입니다. 정답의 근거: 레이어 참여 다음은 로드 상태입니다.
- **D.** Edit target of the session / 세션의 편집 대상
  - [오답 · 함정: 순서 착각] 편집 대상은 더 강한 오피니언 다음에 봅니다. 정답의 근거: 레이어 참여 다음은 로드 상태입니다.

<details><summary>종합 해설</summary>

정답: B. 레이어 참여 다음은 로드 상태입니다.  
  
왜 그런가요?  
대상 → 레이어 참여 → 로드 → 배리언트 → 더 강한 오피니언 → 편집 대상 → 질의 시간 → 경로/활성 순서로 확인합니다. 로드 상태: 오피니언이 언로드된 페이로드 안에 있지 않은가?  
  
기억 팁: 전선 다음은 차단기.  
  
다시 볼 곳: 레슨 「보이지 않는(예상과 다른) 오피니언 진단」 3단계 '로드 상태와 배리언트', 핵심 먼저: 3줄 요약

</details>

### Q-D2-252 · 2.7 · Intermediate · 분석 · doc-verified

A lighter changed a lamp's color in usdview, but the session's edit target was the weaker base layer while shot.usda already held a color. The lamp looks unchanged. Which step explains it?

> 라이터가 usdview에서 램프 색을 바꿨지만 세션의 편집 대상이 더 약한 base 레이어였고 shot.usda에 이미 색이 있었습니다. 램프가 그대로입니다. 어떤 단계가 이를 설명합니까?

- **A.** Variant selection check / 배리언트 선택 확인
  - [오답 · 함정: 배리언트] 배리언트와 관계없는 증상입니다. 정답의 근거: 약한 레이어에 쓴 문제는 편집 대상 단계입니다.
- **B.** Payload load state / 페이로드 로드 상태
  - [오답 · 함정: 로드] 페이로드가 언로드된 증상이 아니라 쓴 레이어가 약한 문제입니다.
- **C.** Path typo or active / 경로 오타 또는 활성
  - [오답 · 함정: 경로] 경로는 맞고, 기록한 레이어가 문제입니다. 정답의 근거: 약한 레이어에 쓴 문제는 편집 대상 단계입니다.
- **D.** Edit target / 편집 대상 ✅
  - [정답] 편집 대상 단계에서 오피니언을 의도한 레이어가 아니라 다른(더 약한) 레이어에 쓰지 않았는지 확인합니다.

<details><summary>종합 해설</summary>

정답: D. 약한 레이어에 쓴 문제는 편집 대상 단계입니다.  
  
왜 그런가요?  
편집 대상: 오피니언을 의도한 레이어가 아니라 다른(더 약한) 레이어에 쓰지 않았는가? 이 경우 더 강한 shot.usda의 값이 계속 이깁니다.  
  
기억 팁: 펜을 엉뚱한 종이에.  
  
다시 볼 곳: 레슨 「보이지 않는(예상과 다른) 오피니언 진단」 4단계 '더 강한 오피니언과 편집 대상'

</details>

### Q-D2-253 · 2.7 · Intermediate · 적용 · doc-verified

A script tries to change a bolt that lives under an instanced engine, and the edit is refused. Which diagnosis step covers this?

> 스크립트가 인스턴스된 엔진 아래의 볼트를 바꾸려 하자 편집이 거부됩니다. 어떤 진단 단계가 이를 다룹니까?

- **A.** Query time of the read / 읽기의 질의 시간
  - [오답 · 함정: 시간] 시간 질의와 관계없는 편집 거부입니다. 정답의 근거: 인스턴스 프록시 편집 시도는 경로/활성 단계입니다.
- **B.** Layer participation check / 레이어 참여 확인
  - [오답 · 함정: 참여] 레이어 포함 여부가 아니라 인스턴스 프록시 편집 문제입니다.
- **C.** Path / active state / 경로/활성 상태 ✅
  - [정답] 경로/활성 상태 단계에서 프림 경로 오타, active = false, 인스턴스 프록시 편집 시도 등을 확인합니다.
- **D.** Stronger opinion check / 더 강한 오피니언 확인
  - [오답 · 함정: 강도] 강도 경쟁이 아니라 편집할 수 없는 프록시입니다. 정답의 근거: 인스턴스 프록시 편집 시도는 경로/활성 단계입니다.

<details><summary>종합 해설</summary>

정답: C. 인스턴스 프록시 편집 시도는 경로/활성 단계입니다.  
  
왜 그런가요?  
경로/활성 상태: 프림 경로 오타, active = false, 인스턴스 프록시 편집 시도 등을 확인합니다.  
  
기억 팁: 복사본 안 부품은 직접 못 고친다.  
  
다시 볼 곳: 레슨 「보이지 않는(예상과 다른) 오피니언 진단」 5단계 '질의 시간과 경로/활성 상태'

</details>

### Q-D2-254 · 2.7 · Intermediate · 분석 · doc-verified

anim.usda holds time samples for a door's angle, but a stronger fix.usda authored a plain default for the same attribute. Animation stops playing. Which step names this cause?

> anim.usda에 문 angle의 타임 샘플이 있는데 더 강한 fix.usda가 같은 어트리뷰트에 시간 없는 기본값을 작성했습니다. 애니메이션이 멈췄습니다. 이 원인을 다루는 단계는 무엇입니까?

- **A.** Query time step / 질의 시간 단계 ✅
  - [정답] 질의 시간 단계에서 Default 시간으로 조회했는지, 더 강한 기본값이 가리고 있지 않은지 확인합니다.
- **B.** Layer participation check / 레이어 참여 확인
  - [오답 · 함정: 참여] 두 레이어 모두 참여하고 있습니다. 정답의 근거: 더 강한 기본값이 샘플을 가리는 것은 질의 시간 단계입니다.
- **C.** Payload load state check / 페이로드 로드 상태 확인
  - [오답 · 함정: 로드] 페이로드와 관계없습니다. 정답의 근거: 더 강한 기본값이 샘플을 가리는 것은 질의 시간 단계입니다.
- **D.** Path typo or active / 경로 오타 또는 활성
  - [오답 · 함정: 경로] 같은 어트리뷰트이므로 경로 문제가 아닙니다. 정답의 근거: 더 강한 기본값이 샘플을 가리는 것은 질의 시간 단계입니다.

<details><summary>종합 해설</summary>

정답: A. 더 강한 기본값이 샘플을 가리는 것은 질의 시간 단계입니다.  
  
왜 그런가요?  
질의 시간: 타임 샘플로 썼는데 Default 시간으로 조회하거나, 더 강한 기본값이 가리고 있지 않은가? 더 강한 레이어의 기본값이 약한 레이어의 타임 샘플을 이깁니다.  
  
기억 팁: 강한 쪽 고정값이 움직임을 덮는다.  
  
다시 볼 곳: 레슨 「보이지 않는(예상과 다른) 오피니언 진단」 5단계 '질의 시간과 경로/활성 상태'

</details>

### Q-D2-255 · 2.7 · Intermediate · 적용 · doc-verified

A supervisor wants to know every layer that contributes a spec to /Set/Table itself, not one attribute. Which Python call fits?

> 슈퍼바이저가 어트리뷰트 하나가 아니라 /Set/Table 프림 자체에 스펙을 기여하는 모든 레이어를 알고 싶어 합니다. 어떤 Python 호출이 맞습니까?

- **A.** attr.GetResolveInfo()
  - [오답 · 함정: 출처 종류] 어트리뷰트 하나의 값 출처 종류만 알려 줍니다. 정답의 근거: 프림 단위 기여 목록은 GetPrimStack()입니다.
- **B.** prim.GetPrimStack() ✅
  - [정답] GetPrimStack()은 프림에 기여하는 스펙 목록을 강한 순으로 보여 줍니다. 프로퍼티 단위는 GetPropertyStack()입니다.
- **C.** prim.GetChildren()
  - [오답 · 함정: 자식] 자식 프림 목록이지 기여 스펙 목록이 아닙니다. 정답의 근거: 프림 단위 기여 목록은 GetPrimStack()입니다.
- **D.** stage.GetLayerStack()
  - [오답 · 함정: 레이어 스택] 스테이지 레이어 목록일 뿐 이 프림에 스펙이 있는지는 보여 주지 않습니다.

<details><summary>종합 해설</summary>

정답: B. 프림 단위 기여 목록은 GetPrimStack()입니다.  
  
왜 그런가요?  
usdview의 Layer Stack / Composition 패널, 또는 Python의 GetPrimStack(), GetPropertyStack(), GetResolveInfo()가 진단 도구입니다. Prim stack은 해당 프림에 기여하는 스펙 목록(강한 순)입니다.  
  
기억 팁: 프림 명단 vs 프로퍼티 명단.  
  
다시 볼 곳: 레슨 「보이지 않는(예상과 다른) 오피니언 진단」 6단계 '진단 도구'

</details>

### Q-D2-256 · 2.7 · Intermediate · 분석 · doc-verified

A team jumped straight to comparing opinion strengths, but the fix layer never appeared in the property stack at all. Which earlier step should have caught the issue?

> 팀이 곧바로 오피니언 강도 비교로 넘어갔지만 수정 레이어는 프로퍼티 스택에 아예 나타나지 않았습니다. 어떤 앞 단계에서 문제를 잡았어야 합니까?

- **A.** Query time of the read / 읽기의 질의 시간
  - [오답 · 함정: 뒤 단계] 질의 시간은 더 뒤 단계이고 스택 누락을 설명하지 못합니다.
- **B.** Edit target of session / 세션의 편집 대상
  - [오답 · 함정: 뒤 단계] 편집 대상은 강도 비교 뒤의 단계입니다. 정답의 근거: 스택에 레이어가 없으면 레이어 참여부터 봅니다.
- **C.** Layer participation / 레이어 참여 ✅
  - [정답] 스택에 아예 없다면 레이어가 스테이지에 포함되지 않았을 수 있습니다. 서브레이어 목록, 레퍼런스 경로 오타, 에셋 경로 해석 실패를 확인합니다.
- **D.** Path / active state / 경로/활성 상태
  - [오답 · 함정: 마지막 단계] 경로/활성은 마지막 단계입니다. 정답의 근거: 스택에 레이어가 없으면 레이어 참여부터 봅니다.

<details><summary>종합 해설</summary>

정답: C. 스택에 레이어가 없으면 레이어 참여부터 봅니다.  
  
왜 그런가요?  
레이어 참여: 그 레이어가 실제로 스테이지에 포함되어 있나? 서브레이어 목록, 레퍼런스 경로 오타, 에셋 경로 해석 실패를 확인합니다. 순서는 대상 → 레이어 참여 → 로드 → 배리언트 → 더 강한 오피니언입니다.  
  
기억 팁: 전선이 안 꽂혔으면 전구 밝기 비교는 무의미.  
  
다시 볼 곳: 레슨 「보이지 않는(예상과 다른) 오피니언 진단」 2단계 '대상과 레이어 참여 확인', 핵심 먼저: 3줄 요약

</details>

### Q-D2-257 · 2.7 · Advanced · 분석 · 심화 · code-verified

A rigger writes a motor gain into fix.usda, then switches the edit target to the weaker base.usda and writes again. What does this code print?

> 리거가 fix.usda에 모터 gain을 쓴 뒤 편집 대상을 더 약한 base.usda로 바꾸고 다시 씁니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
fix = Sdf.Layer.CreateAnonymous("fix"); base = Sdf.Layer.CreateAnonymous("base")
shot = Usd.Stage.CreateInMemory()
shot.GetRootLayer().subLayerPaths.append(fix.identifier)
shot.GetRootLayer().subLayerPaths.append(base.identifier)
shot.SetEditTarget(Usd.EditTarget(fix))
gain = shot.DefinePrim("/Rig/Motor").CreateAttribute("gain", Sdf.ValueTypeNames.Double)
gain.Set(2.0)
shot.SetEditTarget(Usd.EditTarget(base))
gain.Set(9.0)
print(gain.Get(), len(gain.GetPropertyStack()))
```

- **A.** 2.0 1
  - [오답 · 함정: 스택 오해] 두 레이어 모두 오피니언을 가지므로 스택 길이는 2입니다.
- **B.** 9.0 2
  - [오답 · 함정: 마지막 쓰기 우선] 나중에 쓴 값이 아니라 강한 레이어의 값이 이깁니다.
- **C.** 9.0 1
  - [오답 · 함정: 덮어쓰기] 두 번째 Set은 다른 레이어에 새 오피니언을 추가할 뿐입니다.
- **D.** 2.0 2 ✅
  - [정답] 두 번째 Set은 약한 base 레이어에 기록되므로 강한 fix의 2.0이 이기고, 프로퍼티 스택에는 두 레이어의 오피니언 2개가 있습니다.

<details><summary>종합 해설</summary>

정답: D. 약한 편집 대상에 쓴 값은 강한 값에 가려집니다.  
  
왜 그런가요?  
편집 대상: 오피니언을 의도한 레이어가 아니라 다른(더 약한) 레이어에 쓰지 않았는가? GetPropertyStack()으로 강한 순서의 오피니언 목록을 보면 대부분 원인이 드러납니다.  
  
기억 팁: 어디에 썼는지가 언제 썼는지보다 중요.  
  
다시 볼 곳: 레슨 「보이지 않는(예상과 다른) 오피니언 진단」 4단계 '더 강한 오피니언과 편집 대상', 핵심 먼저: 3줄 요약

</details>

### Q-D2-258 · 2.7 · Advanced · 분석 · 심화 · code-verified

A camera's focus is keyed in a weaker layer, and a stronger layer later gets a plain default. What does this code print?

> 카메라 focus를 약한 레이어에 키했고, 나중에 강한 레이어에 시간 없는 기본값이 들어갔습니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
strong = Sdf.Layer.CreateAnonymous("strong"); weak = Sdf.Layer.CreateAnonymous("weak")
cam = Usd.Stage.CreateInMemory()
cam.GetRootLayer().subLayerPaths.append(strong.identifier)
cam.GetRootLayer().subLayerPaths.append(weak.identifier)
cam.SetEditTarget(Usd.EditTarget(weak))
focus = cam.DefinePrim("/Shot/Cam").CreateAttribute("focus", Sdf.ValueTypeNames.Double)
focus.Set(1.0, 10); focus.Set(3.0, 20)
cam.SetEditTarget(Usd.EditTarget(strong))
focus.Set(5.0)
print(focus.Get(10), str(focus.GetResolveInfo(10).GetSource()).split("Source")[-1])
```

- **A.** 1.0 Default
  - [오답 · 함정: 값 혼동] 1.0은 약한 레이어의 샘플 값이라 이기지 못합니다.
- **B.** 1.0 TimeSamples
  - [오답 · 함정: 샘플 우선] 샘플이 있어도 더 강한 레이어의 기본값이 이깁니다.
- **C.** 5.0 TimeSamples
  - [오답 · 함정: 출처 혼동] 값은 강한 레이어의 기본값에서 왔으므로 출처는 Default입니다.
- **D.** 5.0 Default ✅
  - [정답] 더 강한 레이어의 기본값이 약한 레이어의 타임 샘플을 가립니다. 그래서 시간 10에서도 5.0이고 출처는 Default입니다.

<details><summary>종합 해설</summary>

정답: D. 강한 기본값이 약한 샘플을 가립니다.  
  
왜 그런가요?  
질의 시간: 타임 샘플로 썼는데 Default 시간으로 조회하거나, 더 강한 기본값이 가리고 있지 않은가? GetResolveInfo()로 값의 출처 종류를 확인할 수 있습니다.  
  
기억 팁: 강한 쪽 정지 화면이 움직임을 덮는다.  
  
다시 볼 곳: 레슨 「보이지 않는(예상과 다른) 오피니언 진단」 5단계 '질의 시간과 경로/활성 상태'

</details>

## D3 (165문항)

### Q-D3-073 · 3.1 · Beginner · 기억 · doc-verified

A producer asks what 'workstream' means in a USD pipeline plan. Which answer fits?

> 프로듀서가 USD 파이프라인 계획서의 'workstream'이 무슨 뜻인지 묻습니다. 맞는 답은 무엇입니까?

- **A.** The work one team or role owns / 한 팀/역할이 책임지는 작업 흐름 ✅
  - [정답] 워크스트림은 한 팀이나 역할이 책임지는 작업 흐름이며, 레이어 설계의 출발점입니다.
- **B.** A single file format for the whole show / 프로젝트 전체에 쓰는 단일 파일 포맷
  - [오답 · 함정: 포맷] 파일 포맷이 아니라 책임 단위입니다. 정답의 근거: workstream = 한 팀이 책임지는 작업 흐름입니다.
- **C.** The render queue of a single machine / 한 대 컴퓨터의 렌더 대기열
  - [오답 · 함정: 렌더] 렌더 작업과 관계없는 용어입니다. 정답의 근거: workstream = 한 팀이 책임지는 작업 흐름입니다.
- **D.** A list of every saved file revision / 저장된 모든 파일 수정본 목록
  - [오답 · 함정: 버전 이력] 수정 이력은 버전 관리 도구의 영역입니다. 정답의 근거: workstream = 한 팀이 책임지는 작업 흐름입니다.

<details><summary>종합 해설</summary>

정답: A. workstream = 한 팀이 책임지는 작업 흐름입니다.  
  
왜 그런가요?  
워크스트림(workstream)은 '한 팀/역할이 책임지는 작업 흐름'입니다. 레이어 구조를 먼저 그리기보다, 각 팀이 무엇을 책임지는지부터 정리해야 합니다.  
  
기억 팁: 팀 = 도마 하나.  
  
다시 볼 곳: 레슨 「레이어 스택으로 워크스트림 모델링」 1단계 '워크스트림이란'

</details>

### Q-D3-074 · 3.1 · Beginner · 이해 · doc-verified

A new show is starting and the TD wants to sketch the layer stack today. What should be settled before drawing any layers?

> 새 프로젝트가 시작되어 TD가 오늘 레이어 스택을 그리려 합니다. 레이어를 그리기 전에 무엇을 정해야 합니까?

- **A.** Which file format each layer will use / 각 레이어가 쓸 파일 포맷 종류
  - [오답 · 함정: 포맷] 포맷은 책임 분담을 정해 주지 않습니다. 정답의 근거: 책임 정의가 레이어보다 먼저입니다.
- **B.** How many layers the stack may contain / 스택에 둘 수 있는 레이어 개수 상한
  - [오답 · 함정: 개수] 개수는 책임 정의의 결과로 정해집니다. 정답의 근거: 책임 정의가 레이어보다 먼저입니다.
- **C.** Which team owns which paths / 팀별 책임 경로·프로퍼티 ✅
  - [정답] 레이어를 그리기 전에 어느 팀이 어떤 경로와 프로퍼티를 책임지는가부터 정해야 레이어를 나눌 수 있습니다.
- **D.** The color theme of the review viewer / 리뷰 뷰어의 색상 테마 설정
  - [오답 · 함정: 무관] 레이어 설계와 관계없습니다. 정답의 근거: 책임 정의가 레이어보다 먼저입니다.

<details><summary>종합 해설</summary>

정답: C. 책임 정의가 레이어보다 먼저입니다.  
  
왜 그런가요?  
레이어를 그리기 전에 '어느 팀이 어떤 경로와 프로퍼티를 책임지는가'부터 정합니다. 어떤 팀이 어떤 프림 경로와 프로퍼티를 작성하는가? 무엇을 입력으로 받고 무엇을 출력(퍼블리시)하는가?  
  
기억 팁: 구역부터 나누고 도마를 놓는다.  
  
다시 볼 곳: 레슨 「레이어 스택으로 워크스트림 모델링」 2단계 '책임 정의', 핵심 먼저: 3줄 요약

</details>

### Q-D3-075 · 3.1 · Beginner · 기억 · doc-verified

In shot.usda, subLayers = [sim_setup.usda, lighting.usda, layout.usda]. If all three set the same value, whose wins?

> shot.usda의 subLayers = [sim_setup.usda, lighting.usda, layout.usda]입니다. 셋이 같은 값을 쓰면 누구의 값이 이깁니까?

- **A.** Whichever file was saved last / 가장 나중에 저장된 파일
  - [오답 · 함정: 저장 시각] 강도는 저장 시각이 아니라 목록 위치로 정해집니다.
- **B.** layout.usda, listed last / 맨 뒤의 layout.usda
  - [오답 · 함정: 뒤가 강함] 목록 뒤쪽이 더 약합니다. 정답의 근거: 서브레이어는 앞이 강합니다.
- **C.** lighting.usda, the middle one / 가운데의 lighting.usda
  - [오답 · 함정: 가운데] 가운데 위치에 특별한 우선권은 없습니다. 정답의 근거: 서브레이어는 앞이 강합니다.
- **D.** sim_setup.usda, listed first / 맨 앞의 sim_setup.usda ✅
  - [정답] 서브레이어 목록에서 앞이 더 강한 위치이므로 첫 번째인 sim_setup.usda가 이깁니다.

<details><summary>종합 해설</summary>

정답: D. 서브레이어는 앞이 강합니다.  
  
왜 그런가요?  
워크스트림마다 서브레이어를 하나씩 둡니다. 예: shot.usda의 subLayers = [sim_setup.usda, lighting.usda, layout.usda]. 충돌 시 이겨야 할 작업을 앞(더 강한 위치)에 둡니다.  
  
기억 팁: 줄 맨 앞이 결정권자.  
  
다시 볼 곳: 레슨 「레이어 스택으로 워크스트림 모델링」 3단계 '레이어 배치와 강도 순서'

</details>

### Q-D3-076 · 3.1 · Beginner · 이해 · doc-verified

Why can lighting and layout artists work at the same time without overwriting each other in a department-layer setup?

> 부서별 레이어 구성에서 조명과 레이아웃 아티스트가 서로 덮어쓰지 않고 동시에 일할 수 있는 이유는 무엇입니까?

- **A.** USD locks the stage for one user / USD가 스테이지를 한 사용자에게 잠그기 때문
  - [오답 · 함정: 잠금] USD는 이런 잠금으로 병렬 작업을 만들지 않습니다. 정답의 근거: 팀별 레이어가 병렬 작업을 가능하게 합니다.
- **B.** Each team writes to its own layer / 팀마다 자기 레이어에 쓰기 때문 ✅
  - [정답] 여러 팀이 각자 레이어에 작성하므로 서로의 파일을 덮어쓰지 않고 병렬 작업이 가능합니다.
- **C.** Their files are merged nightly by hand / 매일 밤 파일을 손으로 합치기 때문
  - [오답 · 함정: 수동 병합] 손 병합은 레이어 구성의 장점이 아닙니다. 정답의 근거: 팀별 레이어가 병렬 작업을 가능하게 합니다.
- **D.** They take turns editing one shared file / 한 공유 파일을 번갈아 편집하기 때문
  - [오답 · 함정: 공동 편집] 한 파일 공동 편집은 피해야 할 방식입니다. 정답의 근거: 팀별 레이어가 병렬 작업을 가능하게 합니다.

<details><summary>종합 해설</summary>

정답: B. 팀별 레이어가 병렬 작업을 가능하게 합니다.  
  
왜 그런가요?  
워크스트림마다 서브레이어를 하나씩 둡니다. 여러 팀이 각자 레이어에 작성하므로 서로의 파일을 덮어쓰지 않고 병렬 작업이 가능합니다.  
  
기억 팁: 각자 자기 도마.  
  
다시 볼 곳: 레슨 「레이어 스택으로 워크스트림 모델링」 3단계 '레이어 배치와 강도 순서'

</details>

### Q-D3-077 · 3.1 · Beginner · 기억 · doc-verified

Where should a studio keep the history of each change to a lighting layer?

> 스튜디오는 조명 레이어의 변경 이력을 어디에 보관해야 합니까?

- **A.** In Git or an asset management system / Git이나 에셋 관리 시스템 ✅
  - [정답] 이력은 Git이나 에셋 관리 시스템 같은 버전 관리 도구로 다루며, 레이어를 늘려 표현하지 않습니다.
- **B.** As a new sublayer for every change / 변경마다 새 서브레이어로
  - [오답 · 함정: 레이어 이력] 수정마다 레이어를 추가하는 것은 흔한 실수입니다.
- **C.** In the customData of every prim / 모든 프림의 customData에
  - [오답 · 함정: 메타데이터] 프림 메타데이터는 이력 관리 도구가 아닙니다. 정답의 근거: 이력은 버전 관리 도구로 다룹니다.
- **D.** In the file name, like light_fix07 / light_fix07 같은 파일 이름에
  - [오답 · 함정: 파일 이름] 이름에 번호를 붙여도 체계적인 이력이 되지 않습니다.

<details><summary>종합 해설</summary>

정답: A. 이력은 버전 관리 도구로 다룹니다.  
  
왜 그런가요?  
버전 이력은 레이어를 늘려서가 아니라 Git이나 에셋 관리 시스템으로 다룹니다. 이력은 Git이나 에셋 관리 시스템 같은 버전 관리 도구로 다룹니다.  
  
기억 팁: 이력은 장부에, 도마에 아님.  
  
다시 볼 곳: 레슨 「레이어 스택으로 워크스트림 모델링」 5단계 '흔한 실수: 수정마다 레이어 추가'

</details>

### Q-D3-078 · 3.1 · Beginner · 기억 · doc-verified

A handbook says the layout team will 'publish' cell_layout.usda on Friday. What does publish mean here?

> 핸드북에 레이아웃팀이 금요일에 cell_layout.usda를 'publish'한다고 적혀 있습니다. 여기서 publish는 무슨 뜻입니까?

- **A.** Delete all older drafts of the file / 그 파일의 예전 초안을 모두 지우기
  - [오답 · 함정: 삭제] 초안 삭제가 아니라 결과물 확정입니다. 정답의 근거: publish = 결과물을 확정해 내보내기입니다.
- **B.** Post it on a public website for anyone / 누구나 보도록 공개 웹사이트에 올리기
  - [오답 · 함정: 일상 의미] 웹 공개가 아니라 파이프라인 안에서의 확정입니다. 정답의 근거: publish = 결과물을 확정해 내보내기입니다.
- **C.** Print it out for a paper review / 종이 리뷰용으로 출력하기
  - [오답 · 함정: 출력] 출력과 관계없습니다. 정답의 근거: publish = 결과물을 확정해 내보내기입니다.
- **D.** Finalize it for the next team to use / 다음 팀이 쓰도록 확정해 내보내기 ✅
  - [정답] publish는 다음 팀이 쓰도록 결과물을 확정해 내보내는 것입니다. publish = 결과물을 확정해 내보내기입니다.

<details><summary>종합 해설</summary>

정답: D. publish = 결과물을 확정해 내보내기입니다.  
  
왜 그런가요?  
publish는 다음 팀이 쓰도록 결과물을 확정해 내보내다라는 뜻입니다. 책임 정의에서는 무엇을 입력으로 받고 무엇을 출력(퍼블리시)하는가를 정합니다.  
  
기억 팁: 퍼블리시 = 넘길 준비 완료.  
  
다시 볼 곳: 레슨 「레이어 스택으로 워크스트림 모델링」 2단계 '책임 정의', 시험 영어

</details>

### Q-D3-079 · 3.1 · Beginner · 이해 · doc-verified

In the restaurant-kitchen analogy, what does adding a new cutting board for every recipe tweak represent?

> 식당 주방 비유에서 요리를 고칠 때마다 새 도마를 하나씩 늘리는 것은 무엇을 나타냅니까?

- **A.** Giving each team its own layer / 팀마다 자기 레이어 두기
  - [오답 · 함정: 올바른 구조] 팀별 구역 나누기는 비유에서 좋은 쪽입니다. 정답의 근거: 도마 늘리기 = 수정마다 레이어 추가(실수)입니다.
- **B.** Adding a sublayer for every fix / 수정마다 서브레이어 추가 ✅
  - [정답] 요리를 고칠 때마다 새 도마를 늘리면 누가 뭘 하는지 모르게 되듯, 수정마다 레이어를 늘리면 책임이 흐려집니다.
- **C.** Listing the strongest layer first / 가장 강한 레이어를 앞에 두기
  - [오답 · 함정: 강도 순서] 강도 순서는 도마 늘리기와 관계없습니다. 정답의 근거: 도마 늘리기 = 수정마다 레이어 추가(실수)입니다.
- **D.** Agreeing on property namespaces / 프로퍼티 네임스페이스 합의
  - [오답 · 함정: 합의] 네임스페이스 합의는 좋은 관행입니다. 정답의 근거: 도마 늘리기 = 수정마다 레이어 추가(실수)입니다.

<details><summary>종합 해설</summary>

정답: B. 도마 늘리기 = 수정마다 레이어 추가(실수)입니다.  
  
왜 그런가요?  
요리를 고칠 때마다 새 도마를 하나씩 늘리면 주방은 곧 누가 뭘 하는지 모르는 곳이 됩니다. 수정마다 레이어를 추가하는 것은 워크스트림 구조와 버전 이력을 혼동한 것으로, 레이어가 수십 개로 늘어나 책임을 알 수 없게 됩니다.  
  
기억 팁: 도마는 구역 수만큼만.  
  
다시 볼 곳: 레슨 「레이어 스택으로 워크스트림 모델링」 5단계 '흔한 실수: 수정마다 레이어 추가', 쉬운 비유: 주방의 담당 구역

</details>

### Q-D3-080 · 3.1 · Beginner · 기억 · doc-verified

An exam option mentions 'parallel work' between departments. In layer-stack terms, what does that mean?

> 시험 선택지에 부서 간 'parallel work'가 나옵니다. 레이어 스택 관점에서 무슨 뜻입니까?

- **A.** Rendering two shots on one machine / 한 컴퓨터에서 두 샷 렌더링
  - [오답 · 함정: 렌더] 렌더링과 관계없는 용어입니다. 정답의 근거: parallel work = 덮어쓰지 않는 동시 작업입니다.
- **B.** Two teams editing one layer at once / 두 팀이 한 레이어를 동시에 편집
  - [오답 · 함정: 공동 편집] 한 레이어 공동 편집은 서로 덮어쓰게 됩니다. 정답의 근거: parallel work = 덮어쓰지 않는 동시 작업입니다.
- **C.** Simultaneous work without overwriting / 서로 덮어쓰지 않는 동시 작업 ✅
  - [정답] parallel work는 서로 덮어쓰지 않는 동시 작업이며, 팀별 레이어가 이를 가능하게 합니다.
- **D.** Copying the asset once for each team / 팀마다 에셋을 한 부씩 복사
  - [오답 · 함정: 사본] 사본 만들기는 해결책이 아닙니다. 정답의 근거: parallel work = 덮어쓰지 않는 동시 작업입니다.

<details><summary>종합 해설</summary>

정답: C. parallel work = 덮어쓰지 않는 동시 작업입니다.  
  
왜 그런가요?  
parallel work는 서로 덮어쓰지 않는 동시 작업입니다. 여러 팀이 각자 레이어에 작성하므로 서로의 파일을 덮어쓰지 않고 병렬 작업이 가능합니다.  
  
기억 팁: 같은 시간, 다른 도마.  
  
다시 볼 곳: 레슨 「레이어 스택으로 워크스트림 모델링」 3단계 '레이어 배치와 강도 순서', 시험 영어

</details>

### Q-D3-081 · 3.1 · Intermediate · 분석 · doc-verified

After two months, a shot has fix_01.usda through fix_27.usda as sublayers and nobody knows who owns what. What mistake caused this?

> 두 달 뒤 한 샷의 서브레이어가 fix_01.usda부터 fix_27.usda까지 있고 누가 무엇을 책임지는지 아무도 모릅니다. 어떤 실수 때문입니까?

- **A.** Mixing up workstreams with history / 워크스트림 구조와 버전 이력 혼동 ✅
  - [정답] 수정마다 레이어를 추가한 것은 워크스트림 구조와 버전 이력을 혼동한 것으로, 레이어가 수십 개로 늘어나 책임이 흐려집니다.
- **B.** Listing sublayers in the wrong order / 서브레이어를 잘못된 순서로 나열
  - [오답 · 함정: 순서] 순서가 아니라 레이어를 늘린 방식이 문제입니다. 정답의 근거: 수정 레이어 쌓기는 구조와 이력 혼동입니다.
- **C.** Using .usda instead of .usdc files / .usdc 대신 .usda 파일을 씀
  - [오답 · 함정: 포맷] 포맷은 책임 혼란의 원인이 아닙니다. 정답의 근거: 수정 레이어 쌓기는 구조와 이력 혼동입니다.
- **D.** Not adding even more fix layers / fix 레이어를 더 추가하지 않음
  - [오답 · 함정: 더 추가] 더 늘리면 혼란이 커집니다. 정답의 근거: 수정 레이어 쌓기는 구조와 이력 혼동입니다.

<details><summary>종합 해설</summary>

정답: A. 수정 레이어 쌓기는 구조와 이력 혼동입니다.  
  
왜 그런가요?  
흔한 실수는 '수정할 때마다 서브레이어를 하나씩 추가'하는 것입니다. 이것은 워크스트림 구조와 버전 이력을 혼동한 것으로, 레이어가 수십 개로 늘어나 누가 무엇을 책임지는지 알 수 없게 됩니다.  
  
기억 팁: fix_NN 레이어 = 경고 신호.  
  
다시 볼 곳: 레슨 「레이어 스택으로 워크스트림 모델링」 5단계 '흔한 실수: 수정마다 레이어 추가'

</details>

### Q-D3-082 · 3.1 · Intermediate · 적용 · doc-verified

At a drone lab, the flight-dynamics group and the camera group both need to write attributes on /Lab/Drone_02 during the same week. How should they be set up?

> 드론 연구실에서 비행 역학 그룹과 카메라 그룹이 같은 주에 /Lab/Drone_02에 어트리뷰트를 써야 합니다. 어떻게 구성해야 합니까?

- **A.** A sublayer each plus namespaced names / 그룹별 서브레이어와 네임스페이스 이름 ✅
  - [정답] 팀마다 서브레이어를 하나씩 두고, 프로퍼티 이름에 네임스페이스(physics:..., sensor:...)를 붙여 미리 합의합니다.
- **B.** Each group keeps its own drone copy / 그룹마다 드론 에셋 사본을 따로 유지
  - [오답 · 함정: 사본] 사본을 따로 만드는 것은 해결책이 아닙니다. 정답의 근거: 팀별 서브레이어 + 네임스페이스로 합의합니다.
- **C.** Both groups edit drone.usda directly / 두 그룹이 drone.usda를 직접 함께 수정
  - [오답 · 함정: 공동 편집] 한 파일을 함께 고치는 것은 해결책이 아닙니다. 정답의 근거: 팀별 서브레이어 + 네임스페이스로 합의합니다.
- **D.** The camera group waits for flight / 카메라 그룹은 비행 그룹 작업이 끝날 때까지 대기
  - [오답 · 함정: 순차 작업] 병렬 작업의 장점을 버리는 방식입니다. 정답의 근거: 팀별 서브레이어 + 네임스페이스로 합의합니다.

<details><summary>종합 해설</summary>

정답: A. 팀별 서브레이어 + 네임스페이스로 합의합니다.  
  
왜 그런가요?  
팀마다 서브레이어를 하나씩 두고, 어느 팀이 어떤 프로퍼티를 쓰는지 이름 앞에 네임스페이스(예: physics:..., sensor:...)를 붙여 미리 합의합니다. 팀별로 에셋 사본을 따로 만들거나 한 파일을 함께 고치는 것은 해결책이 아닙니다.  
  
기억 팁: 같은 프림, 다른 도마, 다른 이름표.  
  
다시 볼 곳: 레슨 「레이어 스택으로 워크스트림 모델링」 4단계 '같은 프림을 두 팀이 함께 쓸 때'

</details>

### Q-D3-083 · 3.1 · Intermediate · 적용 · doc-verified

Safety review overrides must beat animation whenever they conflict. Where should safety.usda go in the shot's subLayers list?

> 안전 검토 오버라이드는 충돌할 때마다 애니메이션을 이겨야 합니다. 샷의 subLayers 목록에서 safety.usda는 어디에 둬야 합니까?

- **A.** Anywhere; save time decides it / 아무 데나, 저장 시각이 결정
  - [오답 · 함정: 저장 시각] 강도는 저장 시각이 아니라 목록 위치로 정해집니다.
- **B.** After anim.usda, at the very end / anim.usda 뒤, 맨 끝
  - [오답 · 함정: 뒤가 강함] 목록 뒤쪽은 더 약한 위치입니다. 정답의 근거: 이겨야 할 작업은 앞에 둡니다.
- **C.** Inside anim.usda as extra prims / anim.usda 안에 추가 프림으로
  - [오답 · 함정: 합치기] 워크스트림마다 레이어를 따로 둡니다. 정답의 근거: 이겨야 할 작업은 앞에 둡니다.
- **D.** Ahead of anim.usda in the list / 목록에서 anim.usda보다 앞 ✅
  - [정답] 충돌 시 이겨야 할 작업을 앞(더 강한 위치)에 두므로 safety.usda를 anim.usda보다 앞에 둡니다.

<details><summary>종합 해설</summary>

정답: D. 이겨야 할 작업은 앞에 둡니다.  
  
왜 그런가요?  
워크스트림마다 서브레이어를 하나씩 둡니다. 충돌 시 이겨야 할 작업을 앞(더 강한 위치)에 둡니다.  
  
기억 팁: 이겨야 하면 앞줄.  
  
다시 볼 곳: 레슨 「레이어 스택으로 워크스트림 모델링」 3단계 '레이어 배치와 강도 순서'

</details>

### Q-D3-084 · 3.1 · Intermediate · 분석 · doc-verified

A junior TD orders the sublayers by when each department starts work: layout, then animation, then lighting. What is wrong with this reasoning?

> 주니어 TD가 부서 작업 시작 순서대로 서브레이어를 레이아웃, 애니메이션, 조명 순으로 놓습니다. 이 추론의 문제는 무엇입니까?

- **A.** Lighting must always be listed first / 조명은 항상 맨 앞이어야 함
  - [오답 · 함정: 고정 규칙] 어느 팀이 이겨야 하는지는 프로젝트가 정합니다. 정답의 근거: 서브레이어 순서는 강도 순서입니다.
- **B.** Order means strength, not schedule / 순서는 일정이 아니라 강도 ✅
  - [정답] 서브레이어 순서는 작업 일정이 아니라 강도를 뜻합니다. 충돌 시 이겨야 할 작업을 앞에 둬야 합니다.
- **C.** Layout cannot share a stack with others / 레이아웃은 다른 팀과 스택을 공유 못 함
  - [오답 · 함정: 분리] 모든 팀이 한 스택에 서브레이어로 들어갑니다. 정답의 근거: 서브레이어 순서는 강도 순서입니다.
- **D.** Departments may not have own layers / 부서별 레이어는 허용되지 않음
  - [오답 · 함정: 금지 오해] 부서별 레이어가 바로 권장 구조입니다. 정답의 근거: 서브레이어 순서는 강도 순서입니다.

<details><summary>종합 해설</summary>

정답: B. 서브레이어 순서는 강도 순서입니다.  
  
왜 그런가요?  
충돌 시 이겨야 할 작업을 앞(더 강한 위치)에 둡니다. 서브레이어 순서를 작업 순서로 오해하는 것은 흔한 실수입니다.  
  
기억 팁: 줄 순서 = 힘의 순서.  
  
다시 볼 곳: 레슨 「레이어 스택으로 워크스트림 모델링」 3단계 '레이어 배치와 강도 순서'

</details>

### Q-D3-085 · 3.1 · Intermediate · 적용 · doc-verified

When defining a team's responsibility, which pair of questions does the lesson say must be answered?

> 팀의 책임을 정의할 때 레슨이 답해야 한다고 하는 질문 쌍은 무엇입니까?

- **A.** Which renderer it uses; how fast it renders / 어떤 렌더러를 쓰는지, 얼마나 빨리 렌더하는지
  - [오답 · 함정: 렌더] 렌더 성능은 책임 정의의 질문이 아닙니다. 정답의 근거: 책임 = 작성 범위 + 입력/출력입니다.
- **B.** Paths it writes; inputs and outputs / 쓰는 경로와 입력·출력 ✅
  - [정답] 어떤 팀이 어떤 프림 경로와 프로퍼티를 작성하는가, 무엇을 입력으로 받고 무엇을 출력하는가에 답해야 레이어를 나눌 수 있습니다.
- **C.** How many artists it has; their seniority / 아티스트가 몇 명인지, 경력이 어떤지
  - [오답 · 함정: 인력] 인원 정보로는 레이어를 나눌 수 없습니다. 정답의 근거: 책임 = 작성 범위 + 입력/출력입니다.
- **D.** Which file format it likes; its file size / 선호하는 포맷과 파일 크기가 무엇인지
  - [오답 · 함정: 포맷] 포맷 선호는 책임 경계를 알려 주지 않습니다. 정답의 근거: 책임 = 작성 범위 + 입력/출력입니다.

<details><summary>종합 해설</summary>

정답: B. 책임 = 작성 범위 + 입력/출력입니다.  
  
왜 그런가요?  
어떤 팀이 어떤 프림 경로와 프로퍼티를 작성하는가? 무엇을 입력으로 받고 무엇을 출력(퍼블리시)하는가? 이 질문에 답이 있어야 레이어를 나눌 수 있습니다.  
  
기억 팁: 무엇을 쓰고, 받고, 넘기나.  
  
다시 볼 곳: 레슨 「레이어 스택으로 워크스트림 모델링」 2단계 '책임 정의'

</details>

### Q-D3-086 · 3.1 · Intermediate · 분석 · doc-verified

To avoid conflicts, a lead proposes giving the physics and sensor teams separate copies of robot.usd. Why does the lesson reject this?

> 충돌을 피하려고 리드가 물리팀과 센서팀에 robot.usd 사본을 따로 주자고 합니다. 레슨은 왜 이를 거부합니까?

- **A.** Copies are fine if renamed by version / 버전으로 이름만 바꾸면 사본도 괜찮다
  - [오답 · 함정: 이름 변경] 이름을 바꿔도 사본이 갈라지는 문제는 그대로입니다.
- **B.** Copies always render more slowly / 사본은 항상 더 느리게 렌더된다
  - [오답 · 함정: 성능] 성능이 아니라 구조가 문제입니다. 정답의 근거: 사본 대신 팀별 레이어와 네임스페이스입니다.
- **C.** USD cannot open two copies at once / USD는 사본 두 개를 동시에 열 수 없다
  - [오답 · 함정: 기술 제약] 그런 제약 때문이 아닙니다. 정답의 근거: 사본 대신 팀별 레이어와 네임스페이스입니다.
- **D.** Copies are not the fix / 사본은 해결책이 아님 ✅
  - [정답] 팀별로 에셋 사본을 따로 만드는 것은 해결책이 아닙니다. 팀별 서브레이어와 네임스페이스로 같은 프림을 함께 다룹니다.

<details><summary>종합 해설</summary>

정답: D. 사본 대신 팀별 레이어와 네임스페이스입니다.  
  
왜 그런가요?  
팀마다 서브레이어를 하나씩 두고 네임스페이스(예: physics:..., sensor:...)를 붙여 미리 합의합니다. 팀별로 에셋 사본을 따로 만들거나 한 파일을 함께 고치는 것은 해결책이 아닙니다.  
  
기억 팁: 복사본은 갈라진다.  
  
다시 볼 곳: 레슨 「레이어 스택으로 워크스트림 모델링」 4단계 '같은 프림을 두 팀이 함께 쓸 때'

</details>

### Q-D3-087 · 3.1 · Intermediate · 적용 · doc-verified

A studio adds a 'fx' department whose smoke settings must lose to lighting but beat layout. Current list: [lighting.usda, layout.usda]. Where does fx.usda go?

> 스튜디오가 'fx' 부서를 추가합니다. 연기 설정은 조명에는 지고 레이아웃은 이겨야 합니다. 현재 목록은 [lighting.usda, layout.usda]입니다. fx.usda는 어디에 둡니까?

- **A.** Between lighting.usda and layout.usda / lighting.usda와 layout.usda 사이 ✅
  - [정답] 충돌 시 이겨야 할 작업을 앞에 두므로 조명보다 뒤, 레이아웃보다 앞인 가운데에 둡니다.
- **B.** At the front, before lighting.usda / 목록 맨 앞, 즉 lighting.usda보다 더 앞쪽
  - [오답 · 함정: 가장 강함] 그러면 조명까지 이기게 됩니다. 정답의 근거: 강도 요구에 맞게 위치를 고릅니다.
- **C.** At the end, after layout.usda / 목록 맨 끝, layout.usda보다 뒤쪽
  - [오답 · 함정: 가장 약함] 그러면 레이아웃에도 지게 됩니다. 정답의 근거: 강도 요구에 맞게 위치를 고릅니다.
- **D.** Merged into lighting.usda itself / lighting.usda 파일 안에 그대로 합침
  - [오답 · 함정: 합치기] 워크스트림마다 서브레이어를 하나씩 둡니다. 정답의 근거: 강도 요구에 맞게 위치를 고릅니다.

<details><summary>종합 해설</summary>

정답: A. 강도 요구에 맞게 위치를 고릅니다.  
  
왜 그런가요?  
워크스트림마다 서브레이어를 하나씩 둡니다. 충돌 시 이겨야 할 작업을 앞(더 강한 위치)에 둡니다.  
  
기억 팁: 이길 팀 앞, 질 팀 뒤.  
  
다시 볼 곳: 레슨 「레이어 스택으로 워크스트림 모델링」 3단계 '레이어 배치와 강도 순서'

</details>

### Q-D3-088 · 3.1 · Intermediate · 분석 · doc-verified

Two lighters keep overwriting each other's changes in lighting.usda, which they both edit. Which structural change does the lesson point to?

> 두 라이터가 함께 편집하는 lighting.usda에서 서로의 변경을 계속 덮어씁니다. 레슨이 가리키는 구조 변경은 무엇입니까?

- **A.** Split work by owned responsibility / 책임 범위별로 작업을 나누기 ✅
  - [정답] 여러 팀이 하나의 레이어를 공동 편집하면 덮어쓰기가 생깁니다. 책임을 정의하고 워크스트림마다 레이어를 나눠 병렬 작업을 가능하게 합니다.
- **B.** Save more often to win the race / 더 자주 저장해 경쟁에서 이기기
  - [오답 · 함정: 저장] 저장 빈도로는 덮어쓰기를 막지 못합니다. 정답의 근거: 공동 편집 대신 책임별 분리입니다.
- **C.** Add fix_A and fix_B layers per change / 변경마다 fix_A, fix_B 레이어 추가
  - [오답 · 함정: 수정 레이어] 수정마다 레이어를 늘리는 것은 흔한 실수입니다. 정답의 근거: 공동 편집 대신 책임별 분리입니다.
- **D.** Move all lights into layout.usda / 모든 조명을 layout.usda로 옮기기
  - [오답 · 함정: 책임 혼합] 다른 팀 레이어로 옮기면 책임이 더 흐려집니다. 정답의 근거: 공동 편집 대신 책임별 분리입니다.

<details><summary>종합 해설</summary>

정답: A. 공동 편집 대신 책임별 분리입니다.  
  
왜 그런가요?  
레이어를 그리기 전에 '어느 팀이 어떤 경로와 프로퍼티를 책임지는가'부터 정합니다. 여러 팀이 각자 레이어에 작성하므로 서로의 파일을 덮어쓰지 않고 병렬 작업이 가능합니다.  
  
기억 팁: 한 도마에 두 요리사는 금지.  
  
다시 볼 곳: 레슨 「레이어 스택으로 워크스트림 모델링」 3단계 '레이어 배치와 강도 순서', 핵심 먼저: 3줄 요약

</details>

### Q-D3-089 · 3.1 · Intermediate · 적용 · doc-verified

A supervisor wants to see last Tuesday's lighting state. The team uses one lighting.usda tracked in Git. What should they do?

> 슈퍼바이저가 지난 화요일의 조명 상태를 보고 싶어 합니다. 팀은 Git으로 관리하는 lighting.usda 하나를 씁니다. 어떻게 해야 합니까?

- **A.** Ask everyone to undo by hand / 모두에게 손으로 되돌리라고 한다
  - [오답 · 함정: 수동] 버전 관리 도구가 있으면 손으로 되돌릴 필요가 없습니다.
- **B.** Add a tuesday.usda sublayer / tuesday.usda 서브레이어를 추가한다
  - [오답 · 함정: 레이어 이력] 이력을 레이어로 쌓는 것은 흔한 실수입니다. 정답의 근거: 과거 상태는 버전 관리 도구에서 찾습니다.
- **C.** Check out that revision from Git / Git에서 그 시점 수정본을 꺼낸다 ✅
  - [정답] 이력은 Git이나 에셋 관리 시스템 같은 버전 관리 도구로 다루므로, 그 시점 수정본을 꺼내 보면 됩니다.
- **D.** Reverse the order of sublayers / 서브레이어 순서를 뒤집는다
  - [오답 · 함정: 순서] 순서를 바꿔도 과거 상태가 되지 않습니다. 정답의 근거: 과거 상태는 버전 관리 도구에서 찾습니다.

<details><summary>종합 해설</summary>

정답: C. 과거 상태는 버전 관리 도구에서 찾습니다.  
  
왜 그런가요?  
버전 이력은 레이어를 늘려서가 아니라 Git이나 에셋 관리 시스템으로 다룹니다. 이력은 Git이나 에셋 관리 시스템 같은 버전 관리 도구로 다룹니다.  
  
기억 팁: 과거는 장부에서.  
  
다시 볼 곳: 레슨 「레이어 스택으로 워크스트림 모델링」 5단계 '흔한 실수: 수정마다 레이어 추가'

</details>

### Q-D3-090 · 3.1 · Advanced · 분석 · 심화 · code-verified

A pipeline test writes a lamp exposure into three department layers. What does this code print?

> 파이프라인 테스트가 세 부서 레이어에 램프 exposure를 씁니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
names = ["sim_setup", "lighting", "layout"]
layers = {n: Sdf.Layer.CreateAnonymous(n) for n in names}
shot = Usd.Stage.CreateInMemory()
for n in names:
    shot.GetRootLayer().subLayerPaths.append(layers[n].identifier)
for n, v in [("layout", 1.0), ("lighting", 2.0), ("sim_setup", 3.0)]:
    shot.SetEditTarget(Usd.EditTarget(layers[n]))
    shot.OverridePrim("/Cell/Lamp").CreateAttribute("exposure", Sdf.ValueTypeNames.Double).Set(v)
print(shot.GetAttributeAtPath("/Cell/Lamp.exposure").Get())
```

- **A.** 1.0
  - [오답 · 함정: 마지막 위치] layout은 목록 마지막이라 가장 약합니다. 정답의 근거: 목록 첫 번째 레이어가 이깁니다.
- **B.** 3.0 ✅
  - [정답] sim_setup이 subLayers 첫 번째이므로 가장 강하고, 그 값 3.0이 이깁니다. 쓰는 순서는 상관없습니다.
- **C.** 2.0
  - [오답 · 함정: 가운데] lighting은 가운데 위치라 sim_setup에 집니다.
- **D.** 6.0
  - [오답 · 함정: 합산] USD는 값을 합치지 않고 가장 강한 오피니언을 고릅니다.

<details><summary>종합 해설</summary>

정답: B. 목록 첫 번째 레이어가 이깁니다.  
  
왜 그런가요?  
예: shot.usda의 subLayers = [sim_setup.usda, lighting.usda, layout.usda]. 충돌 시 이겨야 할 작업을 앞(더 강한 위치)에 둡니다.  
  
기억 팁: 쓴 순서 아님, 놓인 순서.  
  
다시 볼 곳: 레슨 「레이어 스택으로 워크스트림 모델링」 3단계 '레이어 배치와 강도 순서'

</details>

### Q-D3-091 · 3.1 · Advanced · 분석 · 심화 · code-verified

A QA department layer is inserted at index 0 of a sequence that already had base and anim layers. What does this code print?

> base와 anim 레이어가 있던 시퀀스에 QA 부서 레이어를 0번 위치에 삽입합니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
qa = Sdf.Layer.CreateAnonymous("qa"); anim = Sdf.Layer.CreateAnonymous("anim"); base = Sdf.Layer.CreateAnonymous("base")
seq = Usd.Stage.CreateInMemory()
seq.GetRootLayer().subLayerPaths.append(base.identifier)
seq.GetRootLayer().subLayerPaths.append(anim.identifier)
seq.GetRootLayer().subLayerPaths.insert(0, qa.identifier)
for lay, v in [(base, "base"), (anim, "anim"), (qa, "qa")]:
    seq.SetEditTarget(Usd.EditTarget(lay))
    seq.OverridePrim("/Seq/Door").CreateAttribute("owner", Sdf.ValueTypeNames.String).Set(v)
print(seq.GetAttributeAtPath("/Seq/Door.owner").Get(), len(seq.GetRootLayer().subLayerPaths))
```

- **A.** qa 3 ✅
  - [정답] 0번 위치는 가장 강한 자리이므로 qa 값이 이기고, 서브레이어는 모두 3개입니다.
- **B.** anim 3
  - [오답 · 함정: 추가 순서] 추가한 순서가 아니라 목록 위치가 강도를 정합니다.
- **C.** base 3
  - [오답 · 함정: 첫 추가] base는 qa 삽입 뒤 목록 마지막이라 가장 약합니다.
- **D.** qa 2
  - [오답 · 함정: 교체 착각] insert는 기존 항목을 바꾸지 않고 하나를 더합니다.

<details><summary>종합 해설</summary>

정답: A. 앞에 넣은 레이어가 가장 강합니다.  
  
왜 그런가요?  
워크스트림마다 서브레이어를 하나씩 둡니다. 충돌 시 이겨야 할 작업을 앞(더 강한 위치)에 둡니다.  
  
기억 팁: 맨 앞 끼어들기 = 최강.  
  
다시 볼 곳: 레슨 「레이어 스택으로 워크스트림 모델링」 3단계 '레이어 배치와 강도 순서'

</details>

### Q-D3-092 · 3.1 · Advanced · 분석 · 심화 · code-verified

Physics and sensor teams each author on /Cell/Robot_01 from their own layer using namespaced names. What does this code print?

> 물리팀과 센서팀이 각자 레이어에서 네임스페이스 이름으로 /Cell/Robot_01에 작성합니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
cell = Usd.Stage.CreateInMemory()
phys = Sdf.Layer.CreateAnonymous("phys"); sens = Sdf.Layer.CreateAnonymous("sens")
cell.GetRootLayer().subLayerPaths.append(phys.identifier); cell.GetRootLayer().subLayerPaths.append(sens.identifier)
cell.SetEditTarget(Usd.EditTarget(phys)); cell.OverridePrim("/Cell/Robot_01").CreateAttribute("physics:mass", Sdf.ValueTypeNames.Float).Set(12.0)
cell.SetEditTarget(Usd.EditTarget(sens)); cell.OverridePrim("/Cell/Robot_01").CreateAttribute("sensor:rate", Sdf.ValueTypeNames.Float).Set(30.0)
r = cell.GetPrimAtPath("/Cell/Robot_01")
print(sorted(r.GetPropertyNames()), r.GetAttribute("physics:mass").Get(), r.GetAttribute("sensor:rate").Get())
```

- **A.** ['physics:mass', 'sensor:rate'] 30.0 12.0
  - [오답 · 함정: 값 뒤섞임] 각 프로퍼티는 자기 레이어에서 쓴 값을 그대로 가지므로 값이 뒤바뀌지 않습니다.
- **B.** ['physics:mass', 'sensor:rate'] 12.0 None
  - [오답 · 함정: 약한 값 소실] 약한 레이어의 sensor:rate 값도 이름이 달라 가려지지 않고 30.0으로 남습니다.
- **C.** ['physics:mass', 'sensor:rate'] 12.0 30.0 ✅
  - [정답] 두 팀이 서로 다른 네임스페이스 이름을 쓰므로 충돌 없이 두 프로퍼티가 모두 합성되어 각자의 값이 보입니다.
- **D.** ['mass', 'rate', 'physics', 'sensor'] 12.0 30.0
  - [오답 · 함정: 접두사 분리] 네임스페이스는 이름의 일부로 그대로 남습니다. 정답의 근거: 다른 네임스페이스는 충돌 없이 함께 합성됩니다.

<details><summary>종합 해설</summary>

정답: C. 다른 네임스페이스는 충돌 없이 함께 합성됩니다.  
  
왜 그런가요?  
팀마다 서브레이어를 하나씩 두고, 어느 팀이 어떤 프로퍼티를 쓰는지 이름 앞에 네임스페이스(예: physics:..., sensor:...)를 붙여 미리 합의합니다.  
  
기억 팁: 이름표가 다르면 안 부딪힌다.  
  
다시 볼 곳: 레슨 「레이어 스택으로 워크스트림 모델링」 4단계 '같은 프림을 두 팀이 함께 쓸 때'

</details>

### Q-D3-093 · 3.1 · Advanced · 분석 · doc-verified

A factory twin has 30 sublayers named fix_*.usda, two departments editing one shared layer, and no owner list. Which restructuring best matches the lesson?

> 공장 트윈에 fix_*.usda 서브레이어가 30개 있고, 두 부서가 한 공유 레이어를 편집하며, 책임자 목록이 없습니다. 레슨에 가장 맞는 재구성은 무엇입니까?

- **A.** Owners first, a layer per team, Git history / 책임 정의, 팀별 레이어, Git 이력 ✅
  - [정답] 먼저 팀별 책임을 정하고 워크스트림마다 서브레이어를 하나씩 두며, 수정 이력은 Git 같은 버전 관리 도구로 옮깁니다.
- **B.** Keep the fix layers but sort them by date / fix 레이어는 두고 날짜순으로만 정렬
  - [오답 · 함정: 정렬] 정렬해도 구조와 이력 혼동은 그대로입니다. 정답의 근거: 책임 → 팀별 레이어 → 이력은 버전 관리 도구입니다.
- **C.** Merge everything into one big root layer / 모든 것을 큰 루트 레이어 하나로 합침
  - [오답 · 함정: 통합] 한 파일 공동 편집은 병렬 작업을 막습니다. 정답의 근거: 책임 → 팀별 레이어 → 이력은 버전 관리 도구입니다.
- **D.** Give each department a full asset copy / 부서마다 에셋 전체 사본을 줌
  - [오답 · 함정: 사본] 사본 만들기는 해결책이 아닙니다. 정답의 근거: 책임 → 팀별 레이어 → 이력은 버전 관리 도구입니다.

<details><summary>종합 해설</summary>

정답: A. 책임 → 팀별 레이어 → 이력은 버전 관리 도구입니다.  
  
왜 그런가요?  
레이어를 그리기 전에 '어느 팀이 어떤 경로와 프로퍼티를 책임지는가'부터 정합니다. 워크스트림마다 서브레이어를 하나씩 두고, 버전 이력은 레이어를 늘려서가 아니라 Git이나 에셋 관리 시스템으로 다룹니다.  
  
기억 팁: 구역 → 도마 → 장부.  
  
다시 볼 곳: 레슨 「레이어 스택으로 워크스트림 모델링」 3단계 '레이어 배치와 강도 순서', 5단계 '흔한 실수: 수정마다 레이어 추가', 핵심 먼저: 3줄 요약

</details>

### Q-D3-094 · 3.2 · Beginner · 기억 · doc-verified

A new pipeline lead asks what a workflow diagram is supposed to show. Which answer matches the lesson?

> 새 파이프라인 리드가 워크플로 다이어그램이 무엇을 보여 줘야 하는지 묻습니다. 레슨과 맞는 답은 무엇입니까?

- **A.** Only the file formats used in the show / 프로젝트에 쓰는 파일 포맷 목록만
  - [오답 · 함정: 포맷] 포맷 이름만으로는 흐름을 알 수 없습니다. 정답의 근거: 다이어그램 = 누가·무엇을·어떤 검사로 넘기는지입니다.
- **B.** Who passes what to whom, and the checks / 누가 무엇을 어떤 검사로 넘기는지 ✅
  - [정답] 워크플로 다이어그램은 데이터가 누구에게서 누구에게로, 어떤 형태로, 어떤 검사를 거쳐 이동하는지 보여 줍니다.
- **C.** The render time of every single shot / 모든 샷의 렌더 소요 시간 합계
  - [오답 · 함정: 렌더] 렌더 시간은 워크플로 다이어그램의 내용이 아닙니다. 정답의 근거: 다이어그램 = 누가·무엇을·어떤 검사로 넘기는지입니다.
- **D.** The salary grade of each department / 부서별 급여 등급과 인원 정보
  - [오답 · 함정: 무관] 데이터 흐름과 관계없습니다. 정답의 근거: 다이어그램 = 누가·무엇을·어떤 검사로 넘기는지입니다.

<details><summary>종합 해설</summary>

정답: B. 다이어그램 = 누가·무엇을·어떤 검사로 넘기는지입니다.  
  
왜 그런가요?  
워크플로 다이어그램은 데이터가 누구에게서 누구에게로, 어떤 형태로, 어떤 검사를 거쳐 이동하는지 보여 줍니다. 생산자, 산출물, 소비자, 검사, 화살표 라벨, 퍼블리시 경계와 소유자가 필요합니다.  
  
기억 팁: 택배 추적 화면처럼.  
  
다시 볼 곳: 레슨 「워크플로 다이어그램」 핵심 먼저: 3줄 요약

</details>

### Q-D3-095 · 3.2 · Beginner · 기억 · doc-verified

On a factory workflow diagram, which box is a producer?

> 공장 워크플로 다이어그램에서 생산자(producer)에 해당하는 상자는 무엇입니까?

- **A.** The robot_asset.usd file itself / robot_asset.usd 파일 자체
  - [오답 · 함정: 산출물] 파일은 넘겨지는 산출물입니다. 정답의 근거: 생산자는 데이터를 만들어 내보내는 쪽입니다.
- **B.** The customer receiving delivery.usdz / delivery.usdz를 받는 고객사
  - [오답 · 함정: 소비자] 고객사는 받아서 쓰는 소비자입니다. 정답의 근거: 생산자는 데이터를 만들어 내보내는 쪽입니다.
- **C.** The CAD team exporting geometry / 형상을 내보내는 CAD 팀 ✅
  - [정답] 생산자는 CAD 팀, 시뮬레이션 팀, 변환 툴처럼 데이터를 만들어 내보내는 쪽입니다.
- **D.** The usdchecker validation step / usdchecker 검증 단계
  - [오답 · 함정: 검사] usdchecker는 검사 단계입니다. 정답의 근거: 생산자는 데이터를 만들어 내보내는 쪽입니다.

<details><summary>종합 해설</summary>

정답: C. 생산자는 데이터를 만들어 내보내는 쪽입니다.  
  
왜 그런가요?  
생산자(Producer)는 CAD 팀, 시뮬레이션 팀, 변환 툴 등입니다. producer / consumer는 데이터를 만드는 쪽 / 받는 쪽입니다.  
  
기억 팁: 보내는 사람 = 생산자.  
  
다시 볼 곳: 레슨 「워크플로 다이어그램」 1단계 '생산자, 산출물, 소비자', 시험 영어

</details>

### Q-D3-096 · 3.2 · Beginner · 기억 · doc-verified

Every Monday the sim team logs what it gets from layout. When drawn on the workflow chart, which logged entry is the artifact?

> 매주 월요일 시뮬레이션팀은 레이아웃팀에게서 받은 것을 기록합니다. 워크플로 그림에 옮길 때 기록 중 산출물(artifact)은 무엇입니까?

- **A.** The CAD department that exports it / 그것을 내보내는 레이아웃 부서
  - [오답 · 함정: 생산자] 내보내는 부서는 생산자입니다. 정답의 근거: artifact = 넘겨지는 산출물(파일)입니다.
- **B.** The simulation team that receives it / 그것을 받아 쓰는 시뮬레이션팀 담당자
  - [오답 · 함정: 소비자] 받는 팀은 소비자입니다. 정답의 근거: artifact = 넘겨지는 산출물(파일)입니다.
- **C.** The review approval meeting itself / 리뷰 승인 회의 그 자체
  - [오답 · 함정: 검사] 리뷰 승인은 검사에 해당합니다. 정답의 근거: artifact = 넘겨지는 산출물(파일)입니다.
- **D.** cell_layout.usda handed to simulation / 넘겨받은 cell_layout.usda ✅
  - [정답] 산출물(artifact)은 robot_asset.usd, cell_layout.usda, delivery.usdz처럼 넘겨지는 파일입니다.

<details><summary>종합 해설</summary>

정답: D. artifact = 넘겨지는 산출물(파일)입니다.  
  
왜 그런가요?  
산출물(Artifact)은 robot_asset.usd, cell_layout.usda, delivery.usdz 등입니다. artifact는 넘겨지는 산출물(파일)입니다.  
  
기억 팁: 택배 상자 = 산출물.  
  
다시 볼 곳: 레슨 「워크플로 다이어그램」 1단계 '생산자, 산출물, 소비자', 시험 영어

</details>

### Q-D3-097 · 3.2 · Beginner · 기억 · doc-verified

Which of these would appear as a 'check' box on a workflow diagram?

> 다음 중 워크플로 다이어그램에 '검사(check)' 상자로 들어갈 것은 무엇입니까?

- **A.** Asset validation with usdchecker / usdchecker로 에셋 검증 ✅
  - [정답] 검사는 에셋 검증(usdchecker 등), 단위·축 확인, 리뷰 승인 같은 단계입니다.
- **B.** The robot_asset.usd file on disk / 디스크의 robot_asset.usd 파일
  - [오답 · 함정: 산출물] 파일은 산출물입니다. 정답의 근거: usdchecker, 단위·축 확인, 리뷰 승인이 검사입니다.
- **C.** The simulator that loads the cell / 셀을 불러오는 시뮬레이터
  - [오답 · 함정: 소비자] 시뮬레이터는 소비자입니다. 정답의 근거: usdchecker, 단위·축 확인, 리뷰 승인이 검사입니다.
- **D.** The CAD tool that exports meshes / 메시를 내보내는 CAD 툴
  - [오답 · 함정: 생산자] CAD 툴은 생산자입니다. 정답의 근거: usdchecker, 단위·축 확인, 리뷰 승인이 검사입니다.

<details><summary>종합 해설</summary>

정답: A. usdchecker, 단위·축 확인, 리뷰 승인이 검사입니다.  
  
왜 그런가요?  
검사(Check)는 에셋 검증(usdchecker 등), 단위·축 확인, 리뷰 승인입니다.  
  
기억 팁: 허브 검수대 = 검사.  
  
다시 볼 곳: 레슨 「워크플로 다이어그램」 2단계 '검사와 화살표 라벨'

</details>

### Q-D3-098 · 3.2 · Beginner · 이해 · doc-verified

What should be written on an arrow between the CAD team and the simulation team?

> CAD 팀과 시뮬레이션 팀 사이 화살표에는 무엇을 적어야 합니까?

- **A.** The date the diagram was last drawn / 다이어그램을 마지막으로 그린 날짜
  - [오답 · 함정: 날짜] 그린 날짜는 화살표 라벨의 내용이 아닙니다. 정답의 근거: 화살표 라벨 = 무엇이 이동하는지입니다.
- **B.** Only the word 'USD' in large letters / 큰 글씨로 'USD'라는 단어만
  - [오답 · 함정: 포맷 이름] 포맷 이름만으로는 무엇이 넘어가는지 알 수 없습니다.
- **C.** The names of the artists on the team / 팀 아티스트들의 이름 목록
  - [오답 · 함정: 인력] 사람 이름은 이동하는 데이터가 아닙니다. 정답의 근거: 화살표 라벨 = 무엇이 이동하는지입니다.
- **D.** What moves: geometry, joints, units / 이동하는 것: 형상·조인트·단위 ✅
  - [정답] 화살표 라벨에는 무엇이 이동하는가(형상, 재질, 조인트, 단위)를 적습니다.

<details><summary>종합 해설</summary>

정답: D. 화살표 라벨 = 무엇이 이동하는지입니다.  
  
왜 그런가요?  
화살표 라벨에는 무엇이 이동하는가(형상, 재질, 조인트, 단위)를 적습니다.  
  
기억 팁: 택배 내용물 표시.  
  
다시 볼 곳: 레슨 「워크플로 다이어그램」 2단계 '검사와 화살표 라벨'

</details>

### Q-D3-099 · 3.2 · Beginner · 기억 · doc-verified

A diagram legend marks a 'publish boundary'. What does this mark show?

> 다이어그램 범례에 'publish boundary' 표시가 있습니다. 이 표시는 무엇을 나타냅니까?

- **A.** The edge of the rendered image frame / 렌더 이미지 프레임의 가장자리
  - [오답 · 함정: 렌더] 이미지 영역과 관계없습니다. 정답의 근거: publish boundary = 확정되어 넘어가는 경계입니다.
- **B.** Where the network firewall sits / 네트워크 방화벽이 있는 위치
  - [오답 · 함정: 네트워크] 네트워크 장비 표시가 아닙니다. 정답의 근거: publish boundary = 확정되어 넘어가는 경계입니다.
- **C.** Where an artifact is finalized / 산출물이 확정되어 넘어가는 경계 ✅
  - [정답] publish boundary는 산출물이 확정되어 넘어가는 경계입니다. 여기에 소유자를 표시합니다.
- **D.** The maximum file size a team may send / 팀이 보낼 수 있는 최대 파일 크기
  - [오답 · 함정: 크기] 용량 제한이 아닙니다. 정답의 근거: publish boundary = 확정되어 넘어가는 경계입니다.

<details><summary>종합 해설</summary>

정답: C. publish boundary = 확정되어 넘어가는 경계입니다.  
  
왜 그런가요?  
publish boundary는 산출물이 확정되어 넘어가는 경계입니다. 누가 이 산출물을 확정하고 책임지는가를 표시합니다.  
  
기억 팁: 도장 찍고 넘기는 선.  
  
다시 볼 곳: 레슨 「워크플로 다이어그램」 3단계 '퍼블리시 경계와 소유자', 시험 영어

</details>

### Q-D3-100 · 3.2 · Beginner · 이해 · doc-verified

In the parcel-tracking analogy, why is a tracking page showing only 'parcel → home' useless?

> 택배 추적 비유에서 '택배 → 집'만 보이는 추적 화면이 쓸모없는 이유는 무엇입니까?

- **A.** It reveals the sender's address / 보낸 사람 주소가 드러난다
  - [오답 · 함정: 보안] 비유의 요점은 개인정보가 아닙니다. 정답의 근거: 단계가 안 보이면 문제 지점을 찾을 수 없습니다.
- **B.** It shows too many hubs to read / 허브가 너무 많아 읽기 어렵다
  - [오답 · 함정: 정보 과다] 오히려 정보가 너무 적습니다. 정답의 근거: 단계가 안 보이면 문제 지점을 찾을 수 없습니다.
- **C.** Parcels never get lost in practice / 실제로 택배는 잃어버리지 않는다
  - [오답 · 함정: 무시] 문제가 생겼을 때 추적할 수 있어야 합니다. 정답의 근거: 단계가 안 보이면 문제 지점을 찾을 수 없습니다.
- **D.** You can't tell where it got lost / 어디서 잃어버렸는지 알 수 없다 ✅
  - [정답] '택배 → 집'만 적혀 있으면 상자가 사라졌을 때 어디서 잃어버렸는지 알 수 없습니다. 다이어그램도 단계·소유자·검사가 보여야 합니다.

<details><summary>종합 해설</summary>

정답: D. 단계가 안 보이면 문제 지점을 찾을 수 없습니다.  
  
왜 그런가요?  
택배 추적 화면에는 누가 보냈고, 무엇이, 어느 허브에서 검수되어, 누구에게 갔는지가 나옵니다. '택배 → 집'만 적혀 있으면 상자가 사라졌을 때 어디서 잃어버렸는지 알 수 없습니다.  
  
기억 팁: 중간 허브가 보여야 추적된다.  
  
다시 볼 곳: 레슨 「워크플로 다이어그램」 쉬운 비유: 택배 배송 추적

</details>

### Q-D3-101 · 3.2 · Beginner · 기억 · doc-verified

Which item is a consumer in a robotics workflow diagram?

> 로보틱스 워크플로 다이어그램에서 소비자(consumer)에 해당하는 것은 무엇입니까?

- **A.** A review tool that opens the cell / 셀을 여는 리뷰 툴 ✅
  - [정답] 소비자는 시뮬레이터, 리뷰 툴, 고객사처럼 데이터를 받아서 사용하는 쪽입니다.
- **B.** A converter that writes robot.usd / robot.usd를 써 내는 변환 툴
  - [오답 · 함정: 생산자] 변환 툴은 생산자입니다. 정답의 근거: 소비자는 받아서 쓰는 쪽입니다.
- **C.** The delivery.usdz package / delivery.usdz 패키지 파일
  - [오답 · 함정: 산출물] 패키지는 산출물입니다. 정답의 근거: 소비자는 받아서 쓰는 쪽입니다.
- **D.** The unit and axis check / 단위·축 확인 단계
  - [오답 · 함정: 검사] 단위·축 확인은 검사입니다. 정답의 근거: 소비자는 받아서 쓰는 쪽입니다.

<details><summary>종합 해설</summary>

정답: A. 소비자는 받아서 쓰는 쪽입니다.  
  
왜 그런가요?  
소비자(Consumer)는 시뮬레이터, 리뷰 툴, 고객사입니다. producer / consumer는 데이터를 만드는 쪽 / 받는 쪽입니다.  
  
기억 팁: 받는 사람 = 소비자.  
  
다시 볼 곳: 레슨 「워크플로 다이어그램」 1단계 '생산자, 산출물, 소비자', 시험 영어

</details>

### Q-D3-102 · 3.2 · Intermediate · 분석 · doc-verified

A vendor's slide shows 'CAD → [USD] → Simulator' as the whole pipeline. What can a reviewer NOT learn from it?

> 벤더 슬라이드가 전체 파이프라인을 'CAD → [USD] → Simulator'로만 보여 줍니다. 검토자가 이 그림으로 알 수 없는 것은 무엇입니까?

- **A.** That USD is involved somewhere / 어딘가에 USD가 쓰인다는 것
  - [오답 · 함정: 보이는 것] USD 상자는 그려져 있습니다. 정답의 근거: 상자 하나짜리 USD는 소유자·검사·내용을 숨깁니다.
- **B.** That a simulator receives the data / 시뮬레이터가 데이터를 받는다는 것
  - [오답 · 함정: 보이는 것] 그것은 그림에 나와 있습니다. 정답의 근거: 상자 하나짜리 USD는 소유자·검사·내용을 숨깁니다.
- **C.** That CAD is the starting point / CAD가 출발점이라는 것
  - [오답 · 함정: 보이는 것] 출발점은 그림에 표시되어 있습니다. 정답의 근거: 상자 하나짜리 USD는 소유자·검사·내용을 숨깁니다.
- **D.** Who exports, reviews, what survives / 내보낸 이·검토자·남는 데이터 ✅
  - [정답] 'USD'라는 상자만으로는 누가 내보내는지, 누가 검토하는지, 재질과 조인트가 살아남는지 알 수 없습니다.

<details><summary>종합 해설</summary>

정답: D. 상자 하나짜리 USD는 소유자·검사·내용을 숨깁니다.  
  
왜 그런가요?  
'CAD → [USD] → 시뮬레이터'는 나쁜 예입니다. 'USD'라는 상자만으로는 누가 내보내는지, 누가 검토하는지, 재질과 조인트가 살아남는지 알 수 없습니다.  
  
기억 팁: 상자 하나 = 정보 없음.  
  
다시 볼 곳: 레슨 「워크플로 다이어그램」 4단계 '나쁜 예: 상자 하나짜리 USD'

</details>

### Q-D3-103 · 3.2 · Intermediate · 적용 · doc-verified

A customer reports that the delivered USDZ shows grey surfaces because textures were left out. How should the workflow diagram change?

> 고객이 납품된 USDZ에 텍스처가 빠져 회색 표면만 보인다고 알립니다. 워크플로 다이어그램을 어떻게 바꿔야 합니까?

- **A.** Rename the USDZ box to 'USDZ final' / USDZ 상자 이름을 'USDZ final'로 변경
  - [오답 · 함정: 이름] 이름만 바꿔서는 누락을 막지 못합니다. 정답의 근거: 문제 지점에 소유자와 검사를 둡니다.
- **B.** Packaging owner and dependency check / 패키징 단계에 소유자와 의존성 검사 ✅
  - [정답] 패키징 단계에 소유자를 정하고 그곳에 의존성 검사를 둡니다. 소유자와 검사가 없으면 문제가 생겨도 아무도 고치지 않습니다.
- **C.** Remove the packaging step entirely / 패키징 단계를 아예 삭제
  - [오답 · 함정: 삭제] 납품은 여전히 필요합니다. 정답의 근거: 문제 지점에 소유자와 검사를 둡니다.
- **D.** Add a bigger arrow to the customer / 고객 쪽 화살표를 더 굵게 그림
  - [오답 · 함정: 모양] 화살표 굵기는 검사가 아닙니다. 정답의 근거: 문제 지점에 소유자와 검사를 둡니다.

<details><summary>종합 해설</summary>

정답: B. 문제 지점에 소유자와 검사를 둡니다.  
  
왜 그런가요?  
예를 들어 고객이 받은 USDZ에 텍스처가 빠졌다면, 패키징 단계에 소유자를 정하고 그곳에 의존성 검사를 둡니다. 소유자와 검사가 없는 단계에서 문제가 생기면 아무도 고치지 않습니다.  
  
기억 팁: 포장대에 담당자와 검수.  
  
다시 볼 곳: 레슨 「워크플로 다이어그램」 3단계 '퍼블리시 경계와 소유자'

</details>

### Q-D3-104 · 3.2 · Intermediate · 적용 · doc-verified

The CAD team changes its unit export from millimeters to meters. On the diagram, who should be notified and re-checked first?

> CAD 팀이 단위 내보내기를 밀리미터에서 미터로 바꿉니다. 다이어그램에서 누구에게 먼저 알리고 다시 검사해야 합니까?

- **A.** The final customer at the very end / 맨 끝의 최종 고객사
  - [오답 · 함정: 끝부터] 끝단보다 바로 다음 소비자가 먼저 영향을 받습니다. 정답의 근거: 상위 변경은 바로 다음 소비자부터 확인합니다.
- **B.** The next consumer along the arrow / 화살표를 따라 바로 다음 소비자 ✅
  - [정답] 상위 단계가 바뀌면 화살표를 따라 바로 다음 소비자가 가장 먼저 영향을 받으므로, 그 소비자에게 먼저 알리고 다시 검사합니다.
- **C.** Nobody, since units are cosmetic / 단위는 겉모양이라 아무도 없음
  - [오답 · 함정: 무시] 단위 변경은 스케일을 바꾸는 실제 변경입니다. 정답의 근거: 상위 변경은 바로 다음 소비자부터 확인합니다.
- **D.** Only the CAD team's own reviewer / CAD 팀 내부 검토자만
  - [오답 · 함정: 내부] 변경은 아래로 전달되므로 소비자 확인이 필요합니다. 정답의 근거: 상위 변경은 바로 다음 소비자부터 확인합니다.

<details><summary>종합 해설</summary>

정답: B. 상위 변경은 바로 다음 소비자부터 확인합니다.  
  
왜 그런가요?  
상위 단계가 바뀌면 화살표를 따라 바로 다음 소비자가 가장 먼저 영향을 받으므로, 그 소비자에게 먼저 알리고 다시 검사합니다.  
  
기억 팁: 도미노는 바로 옆부터.  
  
다시 볼 곳: 레슨 「워크플로 다이어그램」 3단계 '퍼블리시 경계와 소유자'

</details>

### Q-D3-105 · 3.2 · Intermediate · 분석 · doc-verified

A diagram mixes 'robot.usd references gripper.usd' arrows with 'CAD team sends meshes to sim' arrows using the same style. What is the problem?

> 한 다이어그램이 'robot.usd가 gripper.usd를 레퍼런스' 화살표와 'CAD 팀이 시뮬레이션에 메시를 보냄' 화살표를 같은 모양으로 섞었습니다. 문제는 무엇입니까?

- **A.** The diagram has too few colors / 다이어그램 색이 너무 적다
  - [오답 · 함정: 색] 색 개수의 문제가 아닙니다. 정답의 근거: 데이터 흐름과 컴포지션 관계는 따로 그립니다.
- **B.** Reference arrows must point upward / 레퍼런스 화살표는 위를 향해야 한다
  - [오답 · 함정: 방향 규칙] 방향 규칙이 아니라 관계 종류가 섞인 것이 문제입니다.
- **C.** Two different relations are mixed / 서로 다른 두 관계를 섞었다 ✅
  - [정답] 데이터 흐름(누가 무엇을 넘기는가)과 컴포지션 관계(어떤 레이어가 어떤 레이어를 레퍼런스하는가)는 서로 다른 관계라 분리해 그립니다.
- **D.** Meshes cannot be sent between teams / 메시는 팀 간에 보낼 수 없다
  - [오답 · 함정: 오해] 메시 전달은 정상적인 데이터 흐름입니다. 정답의 근거: 데이터 흐름과 컴포지션 관계는 따로 그립니다.

<details><summary>종합 해설</summary>

정답: C. 데이터 흐름과 컴포지션 관계는 따로 그립니다.  
  
왜 그런가요?  
데이터 흐름(누가 무엇을 넘기는가)과 컴포지션 관계(어떤 레이어가 어떤 레이어를 레퍼런스하는가)는 서로 다른 관계입니다. 한 그림에 섞으면 혼란스러우므로 분리해서 그리는 것이 좋습니다.  
  
기억 팁: 택배 경로도와 가계도는 따로.  
  
다시 볼 곳: 레슨 「워크플로 다이어그램」 5단계 '데이터 흐름과 컴포지션 관계는 분리'

</details>

### Q-D3-106 · 3.2 · Intermediate · 적용 · doc-verified

Which arrow label is most useful between a conversion tool and a simulation team?

> 변환 툴과 시뮬레이션 팀 사이 화살표 라벨로 가장 유용한 것은 무엇입니까?

- **A.** Geometry, joints, units (m) / 형상·조인트·재질, 단위 미터 ✅
  - [정답] 화살표 라벨에는 무엇이 이동하는가(형상, 재질, 조인트, 단위)를 적어야 누락을 추적할 수 있습니다.
- **B.** 'Data' with no further detail / 추가 설명 없는 '데이터'
  - [오답 · 함정: 모호함] 무엇이 넘어가는지 알 수 없습니다. 정답의 근거: 라벨에는 이동 내용과 단위를 적습니다.
- **C.** 'USD' in bold capital letters / 굵은 대문자 'USD'
  - [오답 · 함정: 포맷 이름] 포맷 이름은 내용을 알려 주지 않습니다. 정답의 근거: 라벨에는 이동 내용과 단위를 적습니다.
- **D.** 'Done!' with a smiley face / 웃는 얼굴과 함께 '완료!'
  - [오답 · 함정: 상태] 상태 표시는 이동 내용이 아닙니다. 정답의 근거: 라벨에는 이동 내용과 단위를 적습니다.

<details><summary>종합 해설</summary>

정답: A. 라벨에는 이동 내용과 단위를 적습니다.  
  
왜 그런가요?  
화살표 라벨에는 무엇이 이동하는가(형상, 재질, 조인트, 단위)를 적습니다. 그림 예에서도 '형상·조인트·단위(m) | 소유: CAD팀'처럼 적습니다.  
  
기억 팁: 내용물 목록이 붙은 상자.  
  
다시 볼 곳: 레슨 「워크플로 다이어그램」 2단계 '검사와 화살표 라벨'

</details>

### Q-D3-107 · 3.2 · Intermediate · 분석 · doc-verified

A broken joint setup slipped past a handoff step that had no owner and no check. According to the lesson, what typically happens next?

> 소유자도 검사도 없는 인계 단계를 통해 잘못된 조인트 설정이 넘어갔습니다. 레슨에 따르면 보통 어떻게 됩니까?

- **A.** USD repairs the joints automatically / USD가 조인트를 자동으로 고친다
  - [오답 · 함정: 자동 수정] USD는 잘못된 설정을 스스로 고치지 않습니다. 정답의 근거: 소유자·검사 없는 단계는 방치됩니다.
- **B.** Nobody takes responsibility to fix it / 아무도 책임지고 고치지 않는다 ✅
  - [정답] 소유자와 검사가 없는 단계에서 문제가 생기면 아무도 고치지 않습니다. 그래서 다이어그램에 소유자와 검사를 표시합니다.
- **C.** The simulator refuses all future files / 시뮬레이터가 이후 파일을 모두 거부한다
  - [오답 · 함정: 과장] 그런 동작은 없습니다. 정답의 근거: 소유자·검사 없는 단계는 방치됩니다.
- **D.** The CAD tool sends a warning email / CAD 툴이 경고 메일을 보낸다
  - [오답 · 함정: 알림] 자동 알림이 생기지 않습니다. 정답의 근거: 소유자·검사 없는 단계는 방치됩니다.

<details><summary>종합 해설</summary>

정답: B. 소유자·검사 없는 단계는 방치됩니다.  
  
왜 그런가요?  
누가 이 산출물을 확정하고 책임지는가를 표시합니다. 소유자와 검사가 없는 단계에서 문제가 생기면 아무도 고치지 않습니다.  
  
기억 팁: 담당 없는 칸 = 사각지대.  
  
다시 볼 곳: 레슨 「워크플로 다이어그램」 3단계 '퍼블리시 경계와 소유자'

</details>

### Q-D3-108 · 3.2 · Intermediate · 적용 · doc-verified

Robot parts arrive in the simulator 100 times too large. Which check box was likely missing between CAD export and simulation?

> 로봇 부품이 시뮬레이터에 100배 크게 도착합니다. CAD 내보내기와 시뮬레이션 사이에 어떤 검사 상자가 빠졌을 가능성이 큽니까?

- **A.** A file-name spelling review / 파일 이름 철자 검토
  - [오답 · 함정: 이름] 철자는 스케일과 관계없습니다. 정답의 근거: 스케일 오류는 단위·축 확인에서 잡습니다.
- **B.** A render-quality approval / 렌더 품질 승인
  - [오답 · 함정: 렌더] 렌더 품질 승인은 스케일 오류를 잡는 검사가 아닙니다. 정답의 근거: 스케일 오류는 단위·축 확인에서 잡습니다.
- **C.** A unit and axis check / 단위·축 확인 ✅
  - [정답] 검사에는 에셋 검증(usdchecker 등), 단위·축 확인, 리뷰 승인이 있습니다. 스케일 문제는 단위·축 확인에서 잡힙니다.
- **D.** A texture resolution audit / 텍스처 해상도 점검
  - [오답 · 함정: 텍스처] 텍스처는 크기 단위 문제를 잡지 못합니다. 정답의 근거: 스케일 오류는 단위·축 확인에서 잡습니다.

<details><summary>종합 해설</summary>

정답: C. 스케일 오류는 단위·축 확인에서 잡습니다.  
  
왜 그런가요?  
검사(Check)는 에셋 검증(usdchecker 등), 단위·축 확인, 리뷰 승인입니다. 그림 예에서도 CAD팀 다음에 [검사] 단위·축 확인, usdchecker를 둡니다.  
  
기억 팁: 크기가 틀리면 자부터.  
  
다시 볼 곳: 레슨 「워크플로 다이어그램」 2단계 '검사와 화살표 라벨'

</details>

### Q-D3-109 · 3.2 · Intermediate · 이해 · doc-verified

In the lesson's example diagram, the simulation team receives robot_asset.usd and later sends work on to packaging. How should it be drawn?

> 레슨 예시 다이어그램에서 시뮬레이션팀은 robot_asset.usd를 받고 나중에 패키징으로 결과를 넘깁니다. 어떻게 그려야 합니까?

- **A.** As an artifact next to the USD file / USD 파일 옆 산출물로
  - [오답 · 함정: 산출물] 팀은 산출물이 아닙니다. 정답의 근거: 한 팀은 받는 쪽이면서 다음 생산자일 수 있습니다.
- **B.** Only as a consumer, never a producer / 소비자로만, 생산자는 아님
  - [오답 · 함정: 고정 역할] 한 팀이 받기도 하고 내보내기도 합니다. 정답의 근거: 한 팀은 받는 쪽이면서 다음 생산자일 수 있습니다.
- **C.** As a check box like usdchecker / usdchecker 같은 검사 상자로
  - [오답 · 함정: 검사] 팀은 검사 상자가 아닙니다. 정답의 근거: 한 팀은 받는 쪽이면서 다음 생산자일 수 있습니다.
- **D.** Consumer, then the next producer / 소비자이자 다음 생산자 ✅
  - [정답] 시뮬레이션팀은 robot_asset.usd의 소비자이면서 패키징으로 넘길 때는 다음 생산자가 됩니다.

<details><summary>종합 해설</summary>

정답: D. 한 팀은 받는 쪽이면서 다음 생산자일 수 있습니다.  
  
왜 그런가요?  
그림 예: CAD팀(생산자) → robot_asset.usd(산출물) → 시뮬레이션팀(소비자 → 다음 생산자) → 패키징 → delivery.usdz → 고객사(소비자). 생산자는 CAD 팀, 시뮬레이션 팀, 변환 툴 등입니다.  
  
기억 팁: 받으면 소비자, 넘기면 생산자.  
  
다시 볼 곳: 레슨 「워크플로 다이어그램」 1단계 '생산자, 산출물, 소비자'

</details>

### Q-D3-110 · 3.2 · Intermediate · 분석 · doc-verified

Two diagrams describe the same pipeline. A lists producers, artifacts, consumers, and labelled arrows but no owners or checks. B adds owners and checks. Why is B better?

> 두 다이어그램이 같은 파이프라인을 설명합니다. A는 생산자·산출물·소비자·라벨 화살표는 있지만 소유자와 검사가 없고, B는 소유자와 검사를 더했습니다. B가 더 나은 이유는 무엇입니까?

- **A.** B uses fewer boxes, so it is simpler / B는 상자가 더 적어서 단순하다
  - [오답 · 함정: 단순성] B는 오히려 요소가 더 많습니다. 정답의 근거: 소유자와 검사가 문제 해결 지점을 만듭니다.
- **B.** Problems get an owner and a catch point / 문제에 책임자와 잡아낼 지점이 생긴다 ✅
  - [정답] 소유자와 검사가 없는 단계에서 문제가 생기면 아무도 고치지 않습니다. B는 문제가 어디서 잡히고 누가 고치는지 보여 줍니다.
- **C.** B removes the need for arrow labels / B는 화살표 라벨이 필요 없다
  - [오답 · 함정: 라벨 생략] 라벨은 여전히 필요합니다. 정답의 근거: 소유자와 검사가 문제 해결 지점을 만듭니다.
- **D.** B merges data flow and composition / B는 데이터 흐름과 컴포지션을 합친다
  - [오답 · 함정: 관계 혼합] 두 관계는 분리해서 그려야 합니다. 정답의 근거: 소유자와 검사가 문제 해결 지점을 만듭니다.

<details><summary>종합 해설</summary>

정답: B. 소유자와 검사가 문제 해결 지점을 만듭니다.  
  
왜 그런가요?  
생산자, 산출물, 소비자, 검사, 화살표 라벨, 퍼블리시 경계와 소유자가 필요합니다. 소유자와 검사가 없는 단계에서 문제가 생기면 아무도 고치지 않습니다.  
  
기억 팁: 누가 잡고 누가 고치나.  
  
다시 볼 곳: 레슨 「워크플로 다이어그램」 3단계 '퍼블리시 경계와 소유자', 핵심 먼저: 3줄 요약

</details>

### Q-D3-111 · 3.2 · Advanced · 분석 · doc-verified

Joints authored in CAD vanish before reaching the simulator, and no one knows at which hop. Which diagram additions would most directly locate and prevent this?

> CAD에서 작성한 조인트가 시뮬레이터에 도착하기 전에 사라지는데, 어느 단계에서 사라지는지 아무도 모릅니다. 이를 가장 직접적으로 찾고 막는 다이어그램 보강은 무엇입니까?

- **A.** Arrow labels listing joints plus a check / 조인트 라벨과 검사 단계 ✅
  - [정답] 화살표 라벨에 무엇이 이동하는지(조인트 포함) 적고 단계마다 검사를 두면 어디서 빠졌는지 추적하고 막을 수 있습니다.
- **B.** A single larger box labelled 'USD' / 'USD'라고 적은 더 큰 상자 하나
  - [오답 · 함정: 상자 하나] 상자 하나로는 재질과 조인트가 살아남는지 알 수 없습니다.
- **C.** Composition arcs drawn on the same chart / 같은 그림에 컴포지션 아크 추가
  - [오답 · 함정: 관계 혼합] 데이터 흐름과 컴포지션을 섞으면 혼란스럽습니다. 정답의 근거: 라벨로 내용을, 검사로 지점을 드러냅니다.
- **D.** Removing the conversion tool from view / 변환 툴을 그림에서 지움
  - [오답 · 함정: 단계 숨김] 단계를 숨기면 추적이 더 어려워집니다. 정답의 근거: 라벨로 내용을, 검사로 지점을 드러냅니다.

<details><summary>종합 해설</summary>

정답: A. 라벨로 내용을, 검사로 지점을 드러냅니다.  
  
왜 그런가요?  
화살표 라벨에는 무엇이 이동하는가(형상, 재질, 조인트, 단위)를 적습니다. 'USD'라는 상자만으로는 누가 내보내는지, 누가 검토하는지, 재질과 조인트가 살아남는지 알 수 없습니다.  
  
기억 팁: 내용물 목록 + 허브 검수.  
  
다시 볼 곳: 레슨 「워크플로 다이어그램」 2단계 '검사와 화살표 라벨', 4단계 '나쁜 예: 상자 하나짜리 USD'

</details>

### Q-D3-112 · 3.2 · Advanced · 분석 · doc-verified

A team draws a single chart showing which layers reference which, and uses it to answer 'who sends what to the customer?'. Why does this fail?

> 한 팀이 어떤 레이어가 어떤 레이어를 레퍼런스하는지만 그린 그림 하나로 '누가 고객에게 무엇을 보내는가?'에 답하려 합니다. 왜 실패합니까?

- **A.** The chart needs more reference arrows / 레퍼런스 화살표가 더 필요하다
  - [오답 · 함정: 더 추가] 같은 종류를 더 그려도 데이터 흐름은 안 보입니다. 정답의 근거: 질문에 맞는 관계를 따로 그립니다.
- **B.** References always point to customers / 레퍼런스는 항상 고객을 가리킨다
  - [오답 · 함정: 오해] 레퍼런스는 레이어 간 관계일 뿐입니다. 정답의 근거: 질문에 맞는 관계를 따로 그립니다.
- **C.** Composition is not the data flow / 컴포지션은 데이터 흐름이 아님 ✅
  - [정답] 컴포지션 관계(어떤 레이어가 어떤 레이어를 레퍼런스하는가)와 데이터 흐름(누가 무엇을 넘기는가)은 서로 다른 관계라 별도 그림이 필요합니다.
- **D.** Customers cannot read layer diagrams / 고객은 레이어 그림을 못 읽는다
  - [오답 · 함정: 독자] 독자 문제가 아니라 관계 종류의 문제입니다. 정답의 근거: 질문에 맞는 관계를 따로 그립니다.

<details><summary>종합 해설</summary>

정답: C. 질문에 맞는 관계를 따로 그립니다.  
  
왜 그런가요?  
데이터 흐름(누가 무엇을 넘기는가)과 컴포지션 관계(어떤 레이어가 어떤 레이어를 레퍼런스하는가)는 서로 다른 관계입니다. 한 그림에 섞으면 혼란스러우므로 분리해서 그리는 것이 좋습니다.  
  
기억 팁: 가계도로 택배 경로를 찾을 수 없다.  
  
다시 볼 곳: 레슨 「워크플로 다이어그램」 5단계 '데이터 흐름과 컴포지션 관계는 분리'

</details>

### Q-D3-113 · 3.2 · Advanced · 분석 · doc-verified

Which diagram for a robot-cell delivery best satisfies the lesson's component list?

> 로봇 셀 납품을 그린 다음 다이어그램 중 레슨의 구성 요소 목록을 가장 잘 만족하는 것은 무엇입니까?

- **A.** A single box 'USD' between two teams / 두 팀 사이 'USD' 상자 하나
  - [오답 · 함정: 상자 하나] 누가 내보내고 검토하는지 알 수 없습니다. 정답의 근거: 구성 요소를 모두 갖춰야 합니다.
- **B.** Teams and files only, arrows unlabeled / 팀과 파일만, 라벨 없는 화살표
  - [오답 · 함정: 라벨 누락] 무엇이 이동하는지 알 수 없습니다. 정답의 근거: 구성 요소를 모두 갖춰야 합니다.
- **C.** Teams, files, checks, labels, owners / 일곱 요소를 모두 표시 ✅
  - [정답] 좋은 다이어그램에는 생산자, 산출물, 소비자, 검사, 화살표 라벨, 퍼블리시 경계와 소유자가 모두 필요합니다.
- **D.** Layer references plus team arrows mixed / 레이어 레퍼런스와 팀 화살표를 섞음
  - [오답 · 함정: 관계 혼합] 두 관계는 분리해서 그립니다. 정답의 근거: 구성 요소를 모두 갖춰야 합니다.

<details><summary>종합 해설</summary>

정답: C. 구성 요소를 모두 갖춰야 합니다.  
  
왜 그런가요?  
워크플로 다이어그램에는 생산자, 산출물, 소비자, 검사, 화살표 라벨, 퍼블리시 경계와 소유자가 필요합니다.  
  
기억 팁: 보낸이·물건·검수·받는이·담당.  
  
다시 볼 곳: 레슨 「워크플로 다이어그램」 핵심 먼저: 3줄 요약

</details>

### Q-D3-114 · 3.2 · Advanced · 분석 · doc-verified

The asset team updates robot_asset.usd. The chain is asset team → simulation team → packaging → customer. Which response matches the lesson?

> 에셋팀이 robot_asset.usd를 갱신합니다. 흐름은 에셋팀 → 시뮬레이션팀 → 패키징 → 고객사입니다. 레슨에 맞는 대응은 무엇입니까?

- **A.** Change nothing; old approvals still hold / 아무것도 안 함, 예전 승인 유지
  - [오답 · 함정: 승인 착각] 입력이 바뀌면 다시 검사해야 합니다. 정답의 근거: 변경은 바로 다음 소비자부터 알리고 검사합니다.
- **B.** Ship to the customer, then wait for bugs / 고객에게 보내고 버그를 기다림
  - [오답 · 함정: 사후 대응] 검사 없이 내보내면 문제를 고객이 발견하게 됩니다.
- **C.** Re-check only the packaging step / 패키징 단계만 다시 검사
  - [오답 · 함정: 건너뜀] 바로 다음 소비자를 건너뛰면 안 됩니다. 정답의 근거: 변경은 바로 다음 소비자부터 알리고 검사합니다.
- **D.** Alert and re-check the simulation team first / 시뮬레이션팀에 먼저 알리고 재검사 ✅
  - [정답] 상위 단계가 바뀌면 화살표를 따라 바로 다음 소비자가 가장 먼저 영향을 받으므로 시뮬레이션팀에 먼저 알리고 다시 검사합니다.

<details><summary>종합 해설</summary>

정답: D. 변경은 바로 다음 소비자부터 알리고 검사합니다.  
  
왜 그런가요?  
상위 단계가 바뀌면 화살표를 따라 바로 다음 소비자가 가장 먼저 영향을 받으므로, 그 소비자에게 먼저 알리고 다시 검사합니다.  
  
기억 팁: 화살표 따라 한 칸씩.  
  
다시 볼 곳: 레슨 「워크플로 다이어그램」 3단계 '퍼블리시 경계와 소유자'

</details>

### Q-D3-115 · 3.3 · Beginner · 이해 · doc-verified

An onboarding slide warns: 'treat /Robot/... paths like a public API'. What is the reason behind that warning?

> 온보딩 슬라이드가 '/Robot/... 경로를 공개 API처럼 다루라'고 경고합니다. 그 경고의 이유는 무엇입니까?

- **A.** They decide the file's compression mode / 파일 압축 방식을 정하기 때문
  - [오답 · 함정: 압축] 경로는 압축과 관계없습니다. 정답의 근거: 프림 경로 = 다른 팀이 의존하는 인터페이스입니다.
- **B.** Other teams' overrides depend on them / 남의 오버라이드가 기대서 ✅
  - [정답] 프림 경로는 다른 팀의 오버라이드와 릴레이션십이 기대는 인터페이스입니다.
- **C.** They are shown on the app's login page / 앱 로그인 화면에 표시되기 때문
  - [오답 · 함정: UI] 사용자 화면을 뜻하는 말이 아닙니다. 정답의 근거: 프림 경로 = 다른 팀이 의존하는 인터페이스입니다.
- **D.** They set the render resolution of shots / 샷의 렌더 해상도를 정하기 때문
  - [오답 · 함정: 렌더] 렌더 설정과 관계없습니다. 정답의 근거: 프림 경로 = 다른 팀이 의존하는 인터페이스입니다.

<details><summary>종합 해설</summary>

정답: B. 프림 경로 = 다른 팀이 의존하는 인터페이스입니다.  
  
왜 그런가요?  
프림 경로는 다른 팀의 오버라이드와 릴레이션십이 기대는 인터페이스입니다. asset interface는 다른 팀이 의존하는 공개 경로·이름입니다.  
  
기억 팁: 경로 = 남들이 쓰는 주소.  
  
다시 볼 곳: 레슨 「명명 규칙과 에셋 인터페이스」 핵심 먼저: 3줄 요약, 시험 영어

</details>

### Q-D3-116 · 3.3 · Beginner · 기억 · doc-verified

A CAD export produces the part name 'Arm-Link 2'. Which prim name follows the naming rule?

> CAD 내보내기에서 부품 이름 'Arm-Link 2'가 나왔습니다. 명명 규칙을 따르는 프림 이름은 무엇입니까?

- **A.** Arm-Link 2
  - [오답 · 함정: 원본 유지] 하이픈과 공백은 쓸 수 없습니다. 정답의 근거: 영문자·숫자·밑줄, 숫자 시작 금지입니다.
- **B.** Arm_Link_2 ✅
  - [정답] 프림 이름은 영문자, 숫자, 밑줄만 쓰고 숫자로 시작하지 않으므로 Arm_Link_2가 맞습니다.
- **C.** 2_Arm_Link
  - [오답 · 함정: 숫자 시작] 숫자로 시작하면 안 됩니다. 정답의 근거: 영문자·숫자·밑줄, 숫자 시작 금지입니다.
- **D.** Arm-Link-2
  - [오답 · 함정: 하이픈] 하이픈은 쓸 수 없습니다. 정답의 근거: 영문자·숫자·밑줄, 숫자 시작 금지입니다.

<details><summary>종합 해설</summary>

정답: B. 영문자·숫자·밑줄, 숫자 시작 금지입니다.  
  
왜 그런가요?  
프림 이름은 영문자, 숫자, 밑줄을 사용하고(공백·하이픈 불가), 숫자로 시작하지 않는 것이 규칙입니다. 그래서 CAD 이름 'Arm-Link 2'는 Arm_Link_2처럼 바꿔야 합니다.  
  
기억 팁: 하이픈·공백은 밑줄로.  
  
다시 볼 곳: 레슨 「명명 규칙과 에셋 인터페이스」 4단계 '프림 이름 규칙'

</details>

### Q-D3-117 · 3.3 · Beginner · 이해 · doc-verified

Why should an asset prim not be named Robot_v3?

> 에셋 프림 이름을 Robot_v3로 지으면 안 되는 이유는 무엇입니까?

- **A.** Names may not contain any digits / 이름에 숫자를 전혀 쓸 수 없다
  - [오답 · 함정: 숫자 금지] 숫자는 처음만 아니면 쓸 수 있습니다. 정답의 근거: 버전은 이름이 아니라 릴리스 식별자로 기록합니다.
- **B.** Underscores are not allowed in names / 이름에 밑줄을 쓸 수 없다
  - [오답 · 함정: 밑줄 금지] 밑줄은 허용되는 문자입니다. 정답의 근거: 버전은 이름이 아니라 릴리스 식별자로 기록합니다.
- **C.** Every version bump changes the path / 버전업마다 경로가 바뀐다 ✅
  - [정답] 버전 번호를 프림 이름에 넣으면 버전업마다 경로가 바뀌므로 피해야 합니다. 버전은 릴리스 식별자로 따로 기록합니다.
- **D.** USD crashes on names longer than 6 / 6자보다 긴 이름은 USD가 멈춘다
  - [오답 · 함정: 길이 제한] 그런 제한은 없습니다. 정답의 근거: 버전은 이름이 아니라 릴리스 식별자로 기록합니다.

<details><summary>종합 해설</summary>

정답: C. 버전은 이름이 아니라 릴리스 식별자로 기록합니다.  
  
왜 그런가요?  
버전 번호를 프림 이름에 넣으면(Robot_v3) 버전업마다 경로가 바뀌므로 피해야 합니다. 버전은 릴리스 식별자로 따로 기록합니다.  
  
기억 팁: 주소에 나이를 넣지 않는다.  
  
다시 볼 곳: 레슨 「명명 규칙과 에셋 인터페이스」 5단계 '버전 번호는 이름에 넣지 않는다'

</details>

### Q-D3-118 · 3.3 · Beginner · 기억 · doc-verified

For a two-finger gripper asset, which value is its identity rather than placement or release?

> 두 손가락 그리퍼 에셋에서 배치나 릴리스가 아니라 정체성(identity)에 해당하는 값은 무엇입니까?

- **A.** v1.4.0 in assetInfo / assetInfo의 v1.4.0
  - [오답 · 함정: 릴리스] 어떤 버전인가는 릴리스 식별자입니다. 정답의 근거: 정체성 = 이것이 무엇인가입니다.
- **B.** /Cell/Robot_03/Gripper
  - [오답 · 함정: 배치] 씬 어디에 놓였는가는 배치입니다. 정답의 근거: 정체성 = 이것이 무엇인가입니다.
- **C.** GripperTwoFinger ✅
  - [정답] 에셋 정체성(identity)은 이것이 무엇인가이며 GripperTwoFinger가 그 예입니다.
- **D.** robot_cell_final.usd
  - [오답 · 함정: 파일 이름] 파일 이름은 정체성 구분의 답이 아닙니다. 정답의 근거: 정체성 = 이것이 무엇인가입니다.

<details><summary>종합 해설</summary>

정답: C. 정체성 = 이것이 무엇인가입니다.  
  
왜 그런가요?  
에셋 정체성(identity)은 이것이 무엇인가입니다(GripperTwoFinger). 씬 배치는 씬 어디에 놓였는가, 릴리스 식별자는 어떤 버전인가입니다.  
  
기억 팁: 무엇 / 어디 / 몇 번째.  
  
다시 볼 곳: 레슨 「명명 규칙과 에셋 인터페이스」 2단계 '세 가지 이름을 구분하기'

</details>

### Q-D3-119 · 3.3 · Beginner · 기억 · doc-verified

Where should a release identifier such as v1.4.0 be recorded for an asset?

> v1.4.0 같은 릴리스 식별자는 에셋의 어디에 기록해야 합니까?

- **A.** assetInfo or version control / assetInfo나 버전 관리 시스템 ✅
  - [정답] 릴리스 식별자는 어떤 버전인가이며 assetInfo나 버전 관리 시스템에 기록합니다.
- **B.** Inside the root prim's name / 루트 프림 이름 안에
  - [오답 · 함정: 이름에 버전] 버전을 이름에 넣으면 경로가 바뀝니다. 정답의 근거: 릴리스는 assetInfo나 버전 관리 시스템에 기록합니다.
- **C.** As a new child prim called v1_4_0 / v1_4_0이라는 새 자식 프림으로
  - [오답 · 함정: 자식 프림] 버전용 프림을 만들지 않습니다. 정답의 근거: 릴리스는 assetInfo나 버전 관리 시스템에 기록합니다.
- **D.** In the scene placement path / 씬 배치 경로 안에
  - [오답 · 함정: 배치 혼동] 배치와 릴리스는 다른 이름입니다. 정답의 근거: 릴리스는 assetInfo나 버전 관리 시스템에 기록합니다.

<details><summary>종합 해설</summary>

정답: A. 릴리스는 assetInfo나 버전 관리 시스템에 기록합니다.  
  
왜 그런가요?  
릴리스 식별자(release)는 어떤 버전인가입니다(v1.4.0, assetInfo나 버전 관리 시스템에 기록). 버전은 릴리스 식별자로 따로 기록합니다.  
  
기억 팁: 버전은 꼬리표에.  
  
다시 볼 곳: 레슨 「명명 규칙과 에셋 인터페이스」 2단계 '세 가지 이름을 구분하기', 5단계 '버전 번호는 이름에 넣지 않는다'

</details>

### Q-D3-120 · 3.3 · Beginner · 이해 · doc-verified

In the apartment-address analogy, what corresponds to the owner changing '1203' to '1203-A'?

> 아파트 호수 비유에서 집주인이 '1203호'를 '1203-A호'로 바꾸는 것은 무엇에 해당합니까?

- **A.** Loading a payload on stage open / 스테이지 열 때 페이로드 로드
  - [오답 · 함정: 로드] 로드 동작과 관계없습니다. 정답의 근거: 호수 변경 = 프림 경로 변경입니다.
- **B.** Adding a new layer to the stack / 스택에 새 레이어 추가
  - [오답 · 함정: 레이어] 주소 변경과 관계없는 동작입니다. 정답의 근거: 호수 변경 = 프림 경로 변경입니다.
- **C.** Recording a release in assetInfo / assetInfo에 릴리스 기록
  - [오답 · 함정: 릴리스] 릴리스 기록은 주소를 바꾸지 않습니다. 정답의 근거: 호수 변경 = 프림 경로 변경입니다.
- **D.** Renaming a prim others depend on / 남이 의존하는 프림 이름 변경 ✅
  - [정답] 호수를 바꾸면 택배가 엉뚱한 곳에 가듯, 다른 팀이 쓰는 프림 경로를 바꾸면 오버라이드가 대상을 잃습니다.

<details><summary>종합 해설</summary>

정답: D. 호수 변경 = 프림 경로 변경입니다.  
  
왜 그런가요?  
택배 기사는 '101동 1203호'라는 주소로 물건을 배달합니다. 집주인이 호수를 마음대로 '1203-A호'로 바꾸면 택배는 엉뚱한 곳에 가거나 반송됩니다. 프림 경로는 다른 팀이 쓰는 주소입니다.  
  
기억 팁: 주소를 바꾸면 택배가 길을 잃는다.  
  
다시 볼 곳: 레슨 「명명 규칙과 에셋 인터페이스」 쉬운 비유: 아파트 호수

</details>

### Q-D3-121 · 3.3 · Beginner · 기억 · doc-verified

Which of these prim names breaks the rule because of how it starts?

> 다음 중 시작 문자 때문에 규칙을 어기는 프림 이름은 무엇입니까?

- **A.** ConveyorBelt
  - [오답 · 함정: 영문자] 영문자만으로 된 이름은 규칙에 맞습니다. 정답의 근거: 숫자로 시작하는 이름은 쓰지 않습니다.
- **B.** Conveyor_3
  - [오답 · 함정: 끝 숫자] 숫자가 처음만 아니면 괜찮습니다. 정답의 근거: 숫자로 시작하는 이름은 쓰지 않습니다.
- **C.** 3_Conveyor ✅
  - [정답] 프림 이름은 숫자로 시작하지 않는 것이 규칙이므로 3_Conveyor는 규칙 위반입니다.
- **D.** Conveyor_Belt
  - [오답 · 함정: 밑줄] 밑줄은 허용됩니다. 정답의 근거: 숫자로 시작하는 이름은 쓰지 않습니다.

<details><summary>종합 해설</summary>

정답: C. 숫자로 시작하는 이름은 쓰지 않습니다.  
  
왜 그런가요?  
프림 이름은 영문자, 숫자, 밑줄을 사용하고(공백·하이픈 불가), 숫자로 시작하지 않는 것이 규칙입니다.  
  
기억 팁: 첫 글자는 숫자 금지.  
  
다시 볼 곳: 레슨 「명명 규칙과 에셋 인터페이스」 4단계 '프림 이름 규칙'

</details>

### Q-D3-122 · 3.3 · Beginner · 기억 · doc-verified

A style guide section is titled 'Naming convention'. What will it describe?

> 스타일 가이드의 한 절 제목이 'Naming convention'입니다. 무엇을 설명합니까?

- **A.** The agreed rules for naming things / 이름을 짓는 합의된 규칙 ✅
  - [정답] naming convention은 명명 규칙입니다. 프림 이름의 허용 문자와 버전 표기 방식 같은 규칙을 다룹니다.
- **B.** How to schedule team meetings / 팀 회의 일정을 잡는 방법
  - [오답 · 함정: 무관] 이름 규칙과 관계없습니다. 정답의 근거: naming convention = 명명 규칙입니다.
- **C.** Which renderer the studio licenses / 스튜디오가 라이선스한 렌더러
  - [오답 · 함정: 렌더러] 이름 규칙과 관계없습니다. 정답의 근거: naming convention = 명명 규칙입니다.
- **D.** The color scheme for UI buttons / UI 버튼의 색상 체계
  - [오답 · 함정: UI] 이름 규칙과 관계없습니다. 정답의 근거: naming convention = 명명 규칙입니다.

<details><summary>종합 해설</summary>

정답: A. naming convention = 명명 규칙입니다.  
  
왜 그런가요?  
naming convention은 명명 규칙입니다. 프림 이름은 영문자, 숫자, 밑줄을 사용하고(공백·하이픈 불가), 숫자로 시작하지 않는 것이 규칙입니다.  
  
기억 팁: convention = 약속.  
  
다시 볼 곳: 레슨 「명명 규칙과 에셋 인터페이스」 4단계 '프림 이름 규칙', 시험 영어

</details>

### Q-D3-123 · 3.3 · Intermediate · 분석 · doc-verified

The asset team renamed /Robot/Gripper to /Robot/EndEffector in v2. Layout's color override on Gripper no longer shows, and no error appeared. Why?

> 에셋팀이 v2에서 /Robot/Gripper를 /Robot/EndEffector로 바꿨습니다. 레이아웃팀의 Gripper 색 오버라이드가 더 이상 보이지 않고 오류도 없었습니다. 이유는 무엇입니까?

- **A.** USD deletes overrides on renamed prims / USD가 이름이 바뀐 프림의 오버라이드를 지운다
  - [오답 · 함정: 삭제] 오버라이드는 지워지지 않고 대상만 잃습니다. 정답의 근거: 이름 변경은 경로 기반 오버라이드를 조용히 끊습니다.
- **B.** The override now targets no prim / 오버라이드가 가리키는 프림이 없어졌다 ✅
  - [정답] Gripper를 EndEffector로 이름만 바꿔도 그 오버라이드는 더 이상 아무 프림에도 적용되지 않고, 오류 없이 조용히 무시되는 경우가 많습니다.
- **C.** Layout's layer failed to load at all / 레이아웃 레이어가 아예 로드되지 않았다
  - [오답 · 함정: 로드] 레이어는 정상이고 경로가 맞지 않을 뿐입니다. 정답의 근거: 이름 변경은 경로 기반 오버라이드를 조용히 끊습니다.
- **D.** Colors cannot be overridden in USD / USD에서는 색을 오버라이드할 수 없다
  - [오답 · 함정: 기능 오해] 색 오버라이드는 가능합니다. 정답의 근거: 이름 변경은 경로 기반 오버라이드를 조용히 끊습니다.

<details><summary>종합 해설</summary>

정답: B. 이름 변경은 경로 기반 오버라이드를 조용히 끊습니다.  
  
왜 그런가요?  
에셋에서 Gripper를 EndEffector로 이름만 바꿔도 그 오버라이드는 더 이상 아무 프림에도 적용되지 않습니다. 오류 없이 조용히 무시되는 경우가 많습니다.  
  
기억 팁: 이사 간 집에 온 택배.  
  
다시 볼 곳: 레슨 「명명 규칙과 에셋 인터페이스」 1단계 '프림 경로는 인터페이스다', 핵심 먼저: 3줄 요약

</details>

### Q-D3-124 · 3.3 · Intermediate · 적용 · doc-verified

To tidy a shared drive, someone moves conveyor.usd to conveyor_belt.usd; every prim inside stays the same. Which dependents fail?

> 공유 드라이브 정리 중 누군가 conveyor.usd를 conveyor_belt.usd로 바꿨고 안의 프림은 모두 그대로입니다. 어떤 의존 대상이 실패합니까?

- **A.** References pointing at conveyor.usd / conveyor.usd를 가리키는 레퍼런스 ✅
  - [정답] 파일 이름을 바꾸면 그 파일을 가리키는 레퍼런스/서브레이어의 에셋 경로가 깨집니다.
- **B.** Overrides keyed on the prim paths / 프림 경로를 키로 쓴 오버라이드 전부
  - [오답 · 함정: 경로 혼동] 프림 경로는 그대로라 경로 기반 오버라이드는 영향받지 않습니다.
- **C.** Relationship targets inside the asset / 에셋 안에 있는 릴레이션십 타깃들
  - [오답 · 함정: 타깃] 프림 경로가 같으면 타깃도 유효합니다. 정답의 근거: 파일 이름 변경은 에셋 경로를 깨뜨립니다.
- **D.** Nothing, since USD tracks files itself / USD가 파일을 알아서 추적하므로 실패 없음
  - [오답 · 함정: 자동 추적] USD는 바뀐 파일 이름을 찾아 주지 않습니다. 정답의 근거: 파일 이름 변경은 에셋 경로를 깨뜨립니다.

<details><summary>종합 해설</summary>

정답: A. 파일 이름 변경은 에셋 경로를 깨뜨립니다.  
  
왜 그런가요?  
파일 이름 변경과 프림 경로 변경은 다른 영향을 줍니다. 파일 이름을 바꾸면 그 파일을 가리키는 레퍼런스/서브레이어의 에셋 경로가 깨집니다.  
  
기억 팁: 파일 = 건물 주소, 프림 = 호수.  
  
다시 볼 곳: 레슨 「명명 규칙과 에셋 인터페이스」 3단계 '파일 이름 변경 vs 프림 경로 변경'

</details>

### Q-D3-125 · 3.3 · Intermediate · 적용 · doc-verified

A sensor rig has a relationship targeting /Cell/Robot_03/Camera. The asset renames Camera to MainCam. What else breaks besides overrides?

> 센서 리그에 /Cell/Robot_03/Camera를 가리키는 릴레이션십이 있습니다. 에셋이 Camera를 MainCam으로 바꿉니다. 오버라이드 외에 무엇이 깨집니까?

- **A.** The sublayer list order / 서브레이어 목록 순서
  - [오답 · 함정: 순서] 레이어 순서는 바뀌지 않습니다. 정답의 근거: 경로 변경은 릴레이션십 타깃도 깨뜨립니다.
- **B.** The texture file paths / 텍스처 파일 경로
  - [오답 · 함정: 파일 혼동] 파일 경로는 프림 이름 변경으로 깨지지 않습니다. 정답의 근거: 경로 변경은 릴레이션십 타깃도 깨뜨립니다.
- **C.** The stage's metersPerUnit / 스테이지의 metersPerUnit
  - [오답 · 함정: 메타데이터] 단위 메타데이터와 관계없습니다. 정답의 근거: 경로 변경은 릴레이션십 타깃도 깨뜨립니다.
- **D.** The relationship target / 릴레이션십 타깃 ✅
  - [정답] 프림 경로를 바꾸면 경로 기반 오버라이드와 릴레이션십 타깃이 깨집니다. 경로 변경은 릴레이션십 타깃도 깨뜨립니다.

<details><summary>종합 해설</summary>

정답: D. 경로 변경은 릴레이션십 타깃도 깨뜨립니다.  
  
왜 그런가요?  
프림 경로를 바꾸면 경로 기반 오버라이드와 릴레이션십 타깃이 깨집니다. 프림 경로는 다른 팀의 오버라이드와 릴레이션십이 기대는 인터페이스입니다.  
  
기억 팁: 호수가 바뀌면 연락처도 끊긴다.  
  
다시 볼 곳: 레슨 「명명 규칙과 에셋 인터페이스」 3단계 '파일 이름 변경 vs 프림 경로 변경', 핵심 먼저: 3줄 요약

</details>

### Q-D3-126 · 3.3 · Intermediate · 분석 · doc-verified

A manager says 'renaming robot.usd and renaming /Robot/Base are the same kind of risk'. What is the correct response?

> 매니저가 'robot.usd 이름 변경과 /Robot/Base 이름 변경은 같은 종류의 위험'이라고 말합니다. 올바른 반응은 무엇입니까?

- **A.** Neither breaks anything in USD / 둘 다 USD에서는 아무것도 안 깨진다
  - [오답 · 함정: 무해] 둘 다 실제로 의존 관계를 깨뜨립니다. 정답의 근거: 파일 이름 변경과 프림 경로 변경은 영향이 다릅니다.
- **B.** Correct, both only break textures / 맞다, 둘 다 텍스처만 깨진다
  - [오답 · 함정: 텍스처] 둘 다 텍스처만의 문제가 아닙니다. 정답의 근거: 파일 이름 변경과 프림 경로 변경은 영향이 다릅니다.
- **C.** They break different things / 깨지는 대상이 서로 다르다 ✅
  - [정답] 파일 이름 변경은 레퍼런스/서브레이어의 에셋 경로를, 프림 경로 변경은 오버라이드와 릴레이션십 타깃을 깨뜨립니다.
- **D.** Only file renames matter at all / 파일 이름 변경만 문제가 된다
  - [오답 · 함정: 한쪽만] 프림 경로 변경도 조용히 오버라이드를 끊습니다. 정답의 근거: 파일 이름 변경과 프림 경로 변경은 영향이 다릅니다.

<details><summary>종합 해설</summary>

정답: C. 파일 이름 변경과 프림 경로 변경은 영향이 다릅니다.  
  
왜 그런가요?  
파일 이름 변경과 프림 경로 변경은 다른 영향을 줍니다. 파일 이름을 바꾸면 그 파일을 가리키는 레퍼런스/서브레이어의 에셋 경로가 깨집니다. 프림 경로를 바꾸면 경로 기반 오버라이드와 릴레이션십 타깃이 깨집니다.  
  
기억 팁: 건물 주소 vs 호수.  
  
다시 볼 곳: 레슨 「명명 규칙과 에셋 인터페이스」 3단계 '파일 이름 변경 vs 프림 경로 변경'

</details>

### Q-D3-127 · 3.3 · Intermediate · 적용 · doc-verified

An asset team ships v1.3, v1.4 and v1.5 of the same robot. How should the version appear so layout overrides keep working?

> 에셋팀이 같은 로봇의 v1.3, v1.4, v1.5를 내보냅니다. 레이아웃 오버라이드가 계속 동작하려면 버전을 어떻게 표시해야 합니까?

- **A.** Rename the root prim to Robot_v1_5 / 루트 프림을 Robot_v1_5로 변경
  - [오답 · 함정: 이름에 버전] 버전업마다 경로가 바뀌어 오버라이드가 끊깁니다. 정답의 근거: 버전은 릴리스 식별자, 경로는 고정입니다.
- **B.** As a release ID; keep prim paths / 릴리스 식별자로, 프림 경로는 유지 ✅
  - [정답] 버전 번호를 프림 이름에 넣으면 경로가 바뀌므로, 버전은 릴리스 식별자로 따로 기록하고 프림 경로는 그대로 둡니다.
- **C.** Add a child prim named after the version / 버전 이름의 자식 프림 추가
  - [오답 · 함정: 자식 프림] 경로 구조를 바꾸는 방식은 피해야 합니다. 정답의 근거: 버전은 릴리스 식별자, 경로는 고정입니다.
- **D.** Ask layout to rewrite every override / 레이아웃팀에 오버라이드를 모두 다시 쓰게 함
  - [오답 · 함정: 떠넘기기] 인터페이스를 지키는 쪽이 에셋팀입니다. 정답의 근거: 버전은 릴리스 식별자, 경로는 고정입니다.

<details><summary>종합 해설</summary>

정답: B. 버전은 릴리스 식별자, 경로는 고정입니다.  
  
왜 그런가요?  
버전 번호를 프림 이름에 넣으면(Robot_v3) 버전업마다 경로가 바뀌므로 피해야 합니다. 버전은 릴리스 식별자로 따로 기록합니다. 릴리스 식별자는 assetInfo나 버전 관리 시스템에 기록합니다.  
  
기억 팁: 주소는 그대로, 꼬리표만 갱신.  
  
다시 볼 곳: 레슨 「명명 규칙과 에셋 인터페이스」 2단계 '세 가지 이름을 구분하기', 5단계 '버전 번호는 이름에 넣지 않는다'

</details>

### Q-D3-128 · 3.3 · Intermediate · 분석 · doc-verified

A review note lists '/Cell/Robot_03/Gripper'. A teammate calls this the gripper's identity. Which term actually fits?

> 리뷰 메모에 '/Cell/Robot_03/Gripper'가 적혀 있습니다. 동료가 이것을 그리퍼의 정체성이라고 부릅니다. 실제로 맞는 용어는 무엇입니까?

- **A.** Manifest list / 매니페스트(manifest)
  - [오답 · 함정: 다른 개념] 매니페스트는 의존성 버전 목록입니다. 정답의 근거: 경로는 씬 배치입니다.
- **B.** Identity name / 정체성(identity)
  - [오답 · 함정: 정체성] 정체성은 이것이 무엇인가(GripperTwoFinger)입니다.
- **C.** Release tag / 릴리스(release)
  - [오답 · 함정: 릴리스] 릴리스는 어떤 버전인가(v1.4.0)입니다. 정답의 근거: 경로는 씬 배치입니다.
- **D.** Placement path / 씬 배치(placement) ✅
  - [정답] 씬 배치(placement)는 씬 어디에 놓였는가이며 /Cell/Robot_03/Gripper가 그 예입니다.

<details><summary>종합 해설</summary>

정답: D. 경로는 씬 배치입니다.  
  
왜 그런가요?  
씬 배치(placement)는 씬 어디에 놓였는가입니다(/Cell/Robot_03/Gripper). 에셋 정체성은 이것이 무엇인가, 릴리스 식별자는 어떤 버전인가입니다.  
  
기억 팁: 어디에 = 배치.  
  
다시 볼 곳: 레슨 「명명 규칙과 에셋 인터페이스」 2단계 '세 가지 이름을 구분하기'

</details>

### Q-D3-129 · 3.3 · Intermediate · 적용 · doc-verified

A converter maps CAD names to prims. Which mapping set is fully valid?

> 변환기가 CAD 이름을 프림 이름으로 바꿉니다. 모두 유효한 매핑 세트는 무엇입니까?

- **A.** Base Plate, Link_1, Tool_Flange
  - [오답 · 함정: 공백] Base Plate에 공백이 있습니다. 정답의 근거: 공백·하이픈·숫자 시작이 없는지 확인합니다.
- **B.** Base_Plate, Link_1, Tool_Flange ✅
  - [정답] 영문자, 숫자, 밑줄만 쓰고 숫자로 시작하지 않으므로 세 이름 모두 유효합니다.
- **C.** Base_Plate, 1_Link, Tool_Flange
  - [오답 · 함정: 숫자 시작] 1_Link는 숫자로 시작합니다. 정답의 근거: 공백·하이픈·숫자 시작이 없는지 확인합니다.
- **D.** Base_Plate, Link_1, Tool-Flange
  - [오답 · 함정: 하이픈] Tool-Flange에 하이픈이 있습니다. 정답의 근거: 공백·하이픈·숫자 시작이 없는지 확인합니다.

<details><summary>종합 해설</summary>

정답: B. 공백·하이픈·숫자 시작이 없는지 확인합니다.  
  
왜 그런가요?  
프림 이름은 영문자, 숫자, 밑줄을 사용하고(공백·하이픈 불가), 숫자로 시작하지 않는 것이 규칙입니다.  
  
기억 팁: 세 가지 금지: 공백, 하이픈, 숫자 시작.  
  
다시 볼 곳: 레슨 「명명 규칙과 에셋 인터페이스」 4단계 '프림 이름 규칙'

</details>

### Q-D3-130 · 3.3 · Intermediate · 분석 · doc-verified

An asset lead wants to rename an often-overridden prim for clarity. Based on the interface idea, what should they consider first?

> 에셋 리드가 명확성을 위해 자주 오버라이드되는 프림 이름을 바꾸고 싶어 합니다. 인터페이스 관점에서 먼저 고려할 것은 무엇입니까?

- **A.** Which teams' overrides would break / 어느 팀의 오버라이드가 깨질지 ✅
  - [정답] 프림 경로는 다른 팀이 의존하는 인터페이스이므로, 이름을 바꾸면 경로 기반 오버라이드가 조용히 무시될 수 있음을 먼저 따져야 합니다.
- **B.** Whether the new name is shorter / 새 이름이 더 짧은지
  - [오답 · 함정: 길이] 길이보다 의존하는 팀이 중요합니다. 정답의 근거: 이름 변경 전에 의존하는 팀을 확인합니다.
- **C.** Whether the file opens faster after / 변경 후 파일이 더 빨리 열리는지
  - [오답 · 함정: 성능] 성능은 인터페이스 판단 기준이 아닙니다. 정답의 근거: 이름 변경 전에 의존하는 팀을 확인합니다.
- **D.** Whether the new name sounds better / 새 이름이 더 그럴듯한지
  - [오답 · 함정: 취향] 취향보다 의존 관계가 먼저입니다. 정답의 근거: 이름 변경 전에 의존하는 팀을 확인합니다.

<details><summary>종합 해설</summary>

정답: A. 이름 변경 전에 의존하는 팀을 확인합니다.  
  
왜 그런가요?  
프림 경로는 다른 팀의 오버라이드와 릴레이션십이 기대는 인터페이스입니다. 프림 이름을 바꾸면 경로 기반 오버라이드가 조용히 무시되고, 파일 이름을 바꾸면 에셋 경로가 깨집니다.  
  
기억 팁: 호수를 바꾸기 전에 택배 받는 사람 확인.  
  
다시 볼 곳: 레슨 「명명 규칙과 에셋 인터페이스」 핵심 먼저: 3줄 요약

</details>

### Q-D3-131 · 3.3 · Intermediate · 적용 · doc-verified

After an asset update, layout reports 'my overrides show no error but have no effect'. Which change in the asset should be suspected first?

> 에셋 업데이트 뒤 레이아웃팀이 '오버라이드에 오류는 없는데 효과가 없다'고 알립니다. 에셋의 어떤 변경을 먼저 의심해야 합니까?

- **A.** The file was saved as .usdc / 파일을 .usdc로 저장함
  - [오답 · 함정: 포맷] 포맷은 경로 매칭에 영향을 주지 않습니다. 정답의 근거: 조용한 무효화는 프림 경로 변경을 먼저 의심합니다.
- **B.** A texture got higher resolution / 텍스처 해상도가 높아짐
  - [오답 · 함정: 텍스처] 해상도는 오버라이드 적용과 관계없습니다. 정답의 근거: 조용한 무효화는 프림 경로 변경을 먼저 의심합니다.
- **C.** A prim was renamed or moved / 프림 이름 변경이나 이동 ✅
  - [정답] 프림 이름을 바꾸면 경로 기반 오버라이드가 오류 없이 조용히 무시되는 경우가 많습니다.
- **D.** A new release ID was recorded / 새 릴리스 식별자를 기록함
  - [오답 · 함정: 릴리스] 릴리스 기록은 경로를 바꾸지 않습니다. 정답의 근거: 조용한 무효화는 프림 경로 변경을 먼저 의심합니다.

<details><summary>종합 해설</summary>

정답: C. 조용한 무효화는 프림 경로 변경을 먼저 의심합니다.  
  
왜 그런가요?  
프림 이름을 바꾸면 경로 기반 오버라이드가 조용히 무시되고, 파일 이름을 바꾸면 에셋 경로가 깨집니다. 오류 없이 조용히 무시되는 경우가 많습니다.  
  
기억 팁: 오류 없는 무효 = 주소 변경.  
  
다시 볼 곳: 레슨 「명명 규칙과 에셋 인터페이스」 핵심 먼저: 3줄 요약

</details>

### Q-D3-132 · 3.3 · Advanced · 분석 · 심화 · code-verified

An ingest script checks proposed CAD names against the identifier rule. What does this code print?

> 인제스트 스크립트가 제안된 CAD 이름을 식별자 규칙으로 검사합니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Tf
proposed = ["Arm-Link 2", "2_Arm_Link", "Arm_Link_2"]
print([Tf.IsValidIdentifier(n) for n in proposed])
```

- **A.** [False, False, True] ✅
  - [정답] 'Arm-Link 2'는 하이픈과 공백, '2_Arm_Link'는 숫자 시작이라 실패하고 Arm_Link_2만 통과합니다.
- **B.** [True, False, True]
  - [오답 · 함정: 하이픈 허용] 하이픈과 공백은 허용되지 않습니다. 정답의 근거: 공백·하이픈·숫자 시작은 실패합니다.
- **C.** [False, True, True]
  - [오답 · 함정: 숫자 시작 허용] 숫자로 시작하는 이름은 허용되지 않습니다. 정답의 근거: 공백·하이픈·숫자 시작은 실패합니다.
- **D.** [True, True, True]
  - [오답 · 함정: 모두 허용] 규칙을 어기는 이름이 두 개 있습니다. 정답의 근거: 공백·하이픈·숫자 시작은 실패합니다.

<details><summary>종합 해설</summary>

정답: A. 공백·하이픈·숫자 시작은 실패합니다.  
  
왜 그런가요?  
프림 이름은 영문자, 숫자, 밑줄을 사용하고(공백·하이픈 불가), 숫자로 시작하지 않는 것이 규칙입니다. 그래서 CAD 이름 'Arm-Link 2'는 Arm_Link_2처럼 바꿔야 합니다.  
  
기억 팁: 통과는 마지막 하나.  
  
다시 볼 곳: 레슨 「명명 규칙과 에셋 인터페이스」 4단계 '프림 이름 규칙'

</details>

### Q-D3-133 · 3.3 · Advanced · 분석 · 심화 · code-verified

Layout keeps an override for /Robot/Gripper while the asset now only defines /Robot/EndEffector. What does this code print?

> 레이아웃은 /Robot/Gripper 오버라이드를 유지하지만 에셋은 이제 /Robot/EndEffector만 정의합니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
asset = Sdf.Layer.CreateAnonymous("asset")
Usd.Stage.Open(asset).DefinePrim("/Robot/EndEffector")
layout = Sdf.Layer.CreateAnonymous("layout")
shot = Usd.Stage.CreateInMemory()
shot.GetRootLayer().subLayerPaths.append(layout.identifier)
shot.GetRootLayer().subLayerPaths.append(asset.identifier)
shot.SetEditTarget(Usd.EditTarget(layout))
shot.OverridePrim("/Robot/Gripper").CreateAttribute("tint", Sdf.ValueTypeNames.String).Set("orange")
ee = shot.GetPrimAtPath("/Robot/EndEffector")
print(ee.HasAttribute("tint"), shot.GetPrimAtPath("/Robot/Gripper").IsDefined())
```

- **A.** True True
  - [오답 · 함정: 모두 성공] 오버라이드는 대상을 잃었습니다. 정답의 근거: 이름 변경 뒤 오버라이드는 허공에 남습니다.
- **B.** True False
  - [오답 · 함정: 자동 연결] USD는 이름이 바뀐 프림으로 오버라이드를 옮겨 주지 않습니다.
- **C.** False True
  - [오답 · 함정: 정의됨 착각] over만 있는 경로는 정의된 프림이 아닙니다. 정답의 근거: 이름 변경 뒤 오버라이드는 허공에 남습니다.
- **D.** False False ✅
  - [정답] 오버라이드는 이름이 바뀐 EndEffector에 적용되지 않고, Gripper 경로에는 over만 남아 정의된 프림이 아닙니다.

<details><summary>종합 해설</summary>

정답: D. 이름 변경 뒤 오버라이드는 허공에 남습니다.  
  
왜 그런가요?  
에셋에서 Gripper를 EndEffector로 이름만 바꿔도 그 오버라이드는 더 이상 아무 프림에도 적용되지 않습니다. 오류 없이 조용히 무시되는 경우가 많습니다.  
  
기억 팁: 옛 주소의 포스트잇.  
  
다시 볼 곳: 레슨 「명명 규칙과 에셋 인터페이스」 1단계 '프림 경로는 인터페이스다'

</details>

### Q-D3-134 · 3.3 · Advanced · 분석 · doc-verified

A team plans three changes: rename robot.usd to arm.usd, rename /Robot/Base to /Robot/Pedestal, and store v2.0 in assetInfo. Which change alone leaves both references and overrides intact?

> 팀이 세 가지 변경을 계획합니다: robot.usd를 arm.usd로, /Robot/Base를 /Robot/Pedestal로 바꾸고, v2.0을 assetInfo에 기록. 레퍼런스와 오버라이드를 모두 온전히 두는 변경은 무엇입니까?

- **A.** Renaming /Robot/Base to /Robot/Pedestal / /Robot/Base를 /Robot/Pedestal로 변경
  - [오답 · 함정: 프림 경로] 경로 기반 오버라이드와 릴레이션십 타깃이 깨집니다.
- **B.** Renaming robot.usd to arm.usd / robot.usd를 arm.usd로 변경
  - [오답 · 함정: 파일 이름] 레퍼런스/서브레이어의 에셋 경로가 깨집니다. 정답의 근거: 릴리스 기록만 인터페이스를 건드리지 않습니다.
- **C.** Recording v2.0 in assetInfo / assetInfo에 v2.0 기록 ✅
  - [정답] 릴리스 식별자 기록은 파일 경로도 프림 경로도 바꾸지 않습니다. 파일 이름 변경은 레퍼런스를, 프림 경로 변경은 오버라이드를 깨뜨립니다.
- **D.** All three are equally safe / 세 가지 모두 똑같이 안전
  - [오답 · 함정: 모두 안전] 앞의 두 변경은 의존 관계를 깨뜨립니다. 정답의 근거: 릴리스 기록만 인터페이스를 건드리지 않습니다.

<details><summary>종합 해설</summary>

정답: C. 릴리스 기록만 인터페이스를 건드리지 않습니다.  
  
왜 그런가요?  
파일 이름을 바꾸면 그 파일을 가리키는 레퍼런스/서브레이어의 에셋 경로가 깨집니다. 프림 경로를 바꾸면 경로 기반 오버라이드와 릴레이션십 타깃이 깨집니다. 릴리스 식별자는 assetInfo나 버전 관리 시스템에 기록합니다.  
  
기억 팁: 꼬리표는 주소를 안 바꾼다.  
  
다시 볼 곳: 레슨 「명명 규칙과 에셋 인터페이스」 2단계 '세 가지 이름을 구분하기', 3단계 '파일 이름 변경 vs 프림 경로 변경'

</details>

### Q-D3-135 · 3.3 · Advanced · 분석 · doc-verified

An integrator proposes naming every delivered prim like 'Gripper-v2 final'. List the problems the lesson would flag.

> 통합 담당자가 납품하는 모든 프림 이름을 'Gripper-v2 final'처럼 짓자고 제안합니다. 레슨이 지적할 문제는 무엇입니까?

- **A.** Only that it is too long to read / 너무 길어 읽기 어렵다는 점만
  - [오답 · 함정: 길이] 길이보다 규칙 위반과 버전 표기가 문제입니다. 정답의 근거: 문자 규칙 위반 + 이름 속 버전 두 가지입니다.
- **B.** Hyphen, space, and a version in it / 하이픈·공백·버전 번호 포함 ✅
  - [정답] 하이픈과 공백은 쓸 수 없고, 버전 번호를 이름에 넣으면 버전업마다 경로가 바뀌어 오버라이드가 끊깁니다.
- **C.** Only that 'final' should be uppercase / 'final'을 대문자로 써야 한다는 점만
  - [오답 · 함정: 대소문자] 대소문자는 핵심 문제가 아닙니다. 정답의 근거: 문자 규칙 위반 + 이름 속 버전 두 가지입니다.
- **D.** No problem if documented in a wiki / 위키에 적어 두면 문제없음
  - [오답 · 함정: 문서화] 문서화해도 규칙 위반은 그대로입니다. 정답의 근거: 문자 규칙 위반 + 이름 속 버전 두 가지입니다.

<details><summary>종합 해설</summary>

정답: B. 문자 규칙 위반 + 이름 속 버전 두 가지입니다.  
  
왜 그런가요?  
프림 이름은 영문자, 숫자, 밑줄을 사용하고(공백·하이픈 불가), 숫자로 시작하지 않는 것이 규칙입니다. 버전 번호를 프림 이름에 넣으면(Robot_v3) 버전업마다 경로가 바뀌므로 피해야 합니다.  
  
기억 팁: 규칙 + 주소 고정.  
  
다시 볼 곳: 레슨 「명명 규칙과 에셋 인터페이스」 4단계 '프림 이름 규칙', 5단계 '버전 번호는 이름에 넣지 않는다'

</details>

### Q-D3-136 · 3.4 · Beginner · 이해 · doc-verified

Artists want their working scene to always pick up the newest approved robot. Which kind of path suits them?

> 아티스트들은 작업 씬이 항상 최신 승인 로봇을 가져오길 원합니다. 어떤 경로가 맞습니까?

- **A.** A copy pasted into each shot file / 각 샷 파일에 붙여 넣은 사본
  - [오답 · 함정: 사본] 사본은 최신으로 갱신되지 않습니다. 정답의 근거: 편의 = 유동 경로입니다.
- **B.** A pinned path like robot/v1.4.0/ / robot/v1.4.0/ 같은 고정 경로
  - [오답 · 함정: 고정] 고정 경로는 최신을 따라가지 않습니다. 정답의 근거: 편의 = 유동 경로입니다.
- **C.** A path with _approved in the name / 이름에 _approved가 붙은 경로
  - [오답 · 함정: 이름 승인] 이름 꼬리표는 최신 추적 방식이 아닙니다. 정답의 근거: 편의 = 유동 경로입니다.
- **D.** A floating path like robot/latest/ / robot/latest/ 같은 유동 경로 ✅
  - [정답] 항상 최신 승인본을 쓰고 싶다면 robot/latest/robot.usd 같은 유동(floating) 경로를 씁니다.

<details><summary>종합 해설</summary>

정답: D. 편의 = 유동 경로입니다.  
  
왜 그런가요?  
편의를 원하면 유동 경로(latest), 재현을 원하면 고정 경로(v1.4.0)를 씁니다. '항상 최신 승인본을 쓰고 싶다'면 robot/latest/robot.usd 같은 유동(floating) 경로를 씁니다.  
  
기억 팁: 오늘의 메뉴 칠판.  
  
다시 볼 곳: 레슨 「버전 관리와 재현성」 1단계 '편의: 유동(floating) 경로', 핵심 먼저: 3줄 요약

</details>

### Q-D3-137 · 3.4 · Beginner · 이해 · doc-verified

A client asks to reopen exactly the scene they reviewed last week. Which kind of path is needed?

> 고객이 지난주에 리뷰한 장면을 그대로 다시 열어 달라고 합니다. 어떤 경로가 필요합니까?

- **A.** Any path, as USD keeps old versions / 아무 경로나, USD가 옛 버전을 보관
  - [오답 · 함정: 자동 보관] USD가 옛 버전을 자동 보관하지 않습니다. 정답의 근거: 재현 = 고정 경로입니다.
- **B.** A floating path like robot/latest/ / robot/latest/ 같은 유동 경로
  - [오답 · 함정: 유동] 유동 경로는 시간이 지나면 다른 내용을 가리킵니다. 정답의 근거: 재현 = 고정 경로입니다.
- **C.** A pinned path like robot/v1.4.0/ / robot/v1.4.0/ 같은 고정 경로 ✅
  - [정답] 지난주 장면을 그대로 다시 열려면 robot/v1.4.0/robot.usd처럼 고정(pinned)된 경로나 식별자를 씁니다.
- **D.** The path of the newest file on disk / 디스크의 가장 최신 파일 경로
  - [오답 · 함정: 최신] 최신 파일은 지난주 내용과 다를 수 있습니다. 정답의 근거: 재현 = 고정 경로입니다.

<details><summary>종합 해설</summary>

정답: C. 재현 = 고정 경로입니다.  
  
왜 그런가요?  
'지난주 고객 리뷰 때 본 장면을 그대로 다시 열고 싶다'면 robot/v1.4.0/robot.usd 처럼 고정(pinned)된 경로나 식별자를 씁니다.  
  
기억 팁: 날짜 찍힌 메뉴판 사진.  
  
다시 볼 곳: 레슨 「버전 관리와 재현성」 2단계 '재현: 고정(pinned) 경로'

</details>

### Q-D3-138 · 3.4 · Beginner · 기억 · doc-verified

What is a 'manifest' in a delivery checklist?

> 납품 체크리스트의 'manifest'는 무엇입니까?

- **A.** A list of the team members on the job / 작업에 참여한 팀원 명단
  - [오답 · 함정: 인력] 사람 명단이 아닙니다. 정답의 근거: manifest = 모든 에셋·의존성 버전 목록입니다.
- **B.** A summary of the client's feedback notes / 고객 피드백 메모 요약본
  - [오답 · 함정: 피드백] 피드백 기록이 아닙니다. 정답의 근거: manifest = 모든 에셋·의존성 버전 목록입니다.
- **C.** The render settings of the final frame / 최종 프레임의 렌더 설정값
  - [오답 · 함정: 렌더] 렌더 설정 목록이 아닙니다. 정답의 근거: manifest = 모든 에셋·의존성 버전 목록입니다.
- **D.** Versions of every asset and dependency used / 모든 의존성의 버전 목록 ✅
  - [정답] 매니페스트는 결과물을 만든 모든 에셋·의존성(텍스처 포함)의 정확한 버전 목록입니다.

<details><summary>종합 해설</summary>

정답: D. manifest = 모든 에셋·의존성 버전 목록입니다.  
  
왜 그런가요?  
manifest는 결과물을 만든 모든 에셋·의존성의 버전 목록입니다. 리뷰나 납품 시점에는 모든 에셋과 의존성(텍스처 포함)의 정확한 버전 목록(매니페스트)을 기록해야 합니다.  
  
기억 팁: 재료 영수증.  
  
다시 볼 곳: 레슨 「버전 관리와 재현성」 3단계 '구조만으로는 재현할 수 없다', 시험 영어

</details>

### Q-D3-139 · 3.4 · Beginner · 기억 · doc-verified

Which Python function gathers the layers, assets, and unresolved paths a USD file depends on?

> USD 파일이 의존하는 레이어, 에셋, 찾지 못한 경로를 한 번에 모으는 Python 함수는 무엇입니까?

- **A.** Usd.Prim.GetPropertyNames
  - [오답 · 함정: 프로퍼티] 프림 프로퍼티 이름 목록입니다. 정답의 근거: 의존성 수집은 ComputeAllDependencies입니다.
- **B.** Usd.Stage.GetLayerStack
  - [오답 · 함정: 레이어 스택] 레이어 스택만 보며 텍스처나 미해결 경로는 주지 않습니다.
- **C.** Sdf.Layer.GetExternalReferences
  - [오답 · 함정: 한 레이어만] 레이어 하나의 외부 경로만 보며, 연결된 파일 전체와 미해결 경로 목록을 한 번에 주지 않습니다.
- **D.** UsdUtils.ComputeAllDependencies ✅
  - [정답] UsdUtils.ComputeAllDependencies(파일 경로)는 연결된 레이어와 텍스처 같은 에셋, 찾지 못한 경로를 한 번에 돌려줍니다.

<details><summary>종합 해설</summary>

정답: D. 의존성 수집은 ComputeAllDependencies입니다.  
  
왜 그런가요?  
버전 매니페스트를 손으로 만들면 빠지는 파일이 생깁니다. Python의 UsdUtils.ComputeAllDependencies(파일 경로)는 그 파일이 서브레이어·레퍼런스·페이로드로 연결한 레이어와 텍스처 같은 에셋, 그리고 찾지 못한 경로를 한 번에 돌려줍니다.  
  
기억 팁: 의존성 한 번에 긁어모으기.  
  
다시 볼 곳: 레슨 「버전 관리와 재현성」 4단계 '의존성 목록을 자동으로 모으기'

</details>

### Q-D3-140 · 3.4 · Beginner · 이해 · doc-verified

A file named robot_approved.usd sits on the server. Does that count as an approval record?

> 서버에 robot_approved.usd라는 파일이 있습니다. 이것이 승인 기록이 됩니까?

- **A.** Yes, the suffix is the official record / 그렇다, 접미사가 공식 기록이다
  - [오답 · 함정: 이름 승인] 이름 꼬리표는 승인 내용을 담지 못합니다. 정답의 근거: 승인 기록 = 누가·언제·어떤 버전입니다.
- **B.** No; record who, when, which version / 아니다, 승인 이력이 필요 ✅
  - [정답] 파일 이름에 _approved를 붙이는 것은 승인 기록이 아닙니다. 누가, 언제, 어떤 버전을 승인했는지가 기록되어야 합니다.
- **C.** Yes, if the file is also read-only / 그렇다, 읽기 전용이기도 하면
  - [오답 · 함정: 권한] 권한 설정도 승인 기록이 아닙니다. 정답의 근거: 승인 기록 = 누가·언제·어떤 버전입니다.
- **D.** Only if it is saved as .usdc binary / .usdc 바이너리로 저장했을 때만
  - [오답 · 함정: 포맷] 포맷은 승인과 관계없습니다. 정답의 근거: 승인 기록 = 누가·언제·어떤 버전입니다.

<details><summary>종합 해설</summary>

정답: B. 승인 기록 = 누가·언제·어떤 버전입니다.  
  
왜 그런가요?  
승인은 파일 이름(_approved)이 아니라 누가·언제·어떤 버전을 승인했는지로 기록합니다. 파일 이름에 _approved를 붙이는 것은 승인 기록이 아닙니다.  
  
기억 팁: 도장 이름 말고 결재란.  
  
다시 볼 곳: 레슨 「버전 관리와 재현성」 5단계 '에셋 해석기와 승인 기록'

</details>

### Q-D3-141 · 3.4 · Beginner · 이해 · doc-verified

In the menu analogy, what plays the role of the dated photo of last week's menu board?

> 메뉴판 비유에서 지난주 메뉴판을 찍은 날짜 사진 역할을 하는 것은 무엇입니까?

- **A.** Pinned path + manifest / 고정 경로와 매니페스트 ✅
  - [정답] 유동 경로는 늘 최신인 칠판, 고정 경로와 매니페스트는 날짜 찍힌 사진입니다.
- **B.** A floating latest path / 유동 latest 경로
  - [오답 · 함정: 칠판] 유동 경로는 늘 바뀌는 칠판입니다. 정답의 근거: 날짜 사진 = 고정 경로 + 매니페스트입니다.
- **C.** A file renamed _approved / _approved로 바꾼 파일
  - [오답 · 함정: 이름] 이름 꼬리표는 그날 상태를 보존하지 않습니다. 정답의 근거: 날짜 사진 = 고정 경로 + 매니페스트입니다.
- **D.** One more fix sublayer / fix 서브레이어 하나 더
  - [오답 · 함정: 레이어] 레이어를 늘리는 것은 재현 수단이 아닙니다. 정답의 근거: 날짜 사진 = 고정 경로 + 매니페스트입니다.

<details><summary>종합 해설</summary>

정답: A. 날짜 사진 = 고정 경로 + 매니페스트입니다.  
  
왜 그런가요?  
'오늘의 메뉴' 칠판은 늘 최신이라 편하지만, 지난주에 먹은 메뉴를 다시 확인할 수는 없습니다. 지난주 메뉴를 다시 보려면 그날 날짜가 찍힌 메뉴판 사진이 있어야 합니다. 유동 경로는 칠판, 고정 경로와 매니페스트는 날짜 찍힌 사진입니다.  
  
기억 팁: 칠판 vs 사진.  
  
다시 볼 곳: 레슨 「버전 관리와 재현성」 쉬운 비유: 사진 촬영 당시의 메뉴판

</details>

### Q-D3-142 · 3.4 · Beginner · 기억 · doc-verified

An audit form asks whether a project has 'reproducibility'. What is being asked?

> 감사 양식이 프로젝트에 'reproducibility'가 있는지 묻습니다. 무엇을 묻는 것입니까?

- **A.** Whether the scene renders in real time / 씬이 실시간으로 렌더되는지
  - [오답 · 함정: 렌더] 렌더 성능과 관계없습니다. 정답의 근거: reproducibility = 재현성입니다.
- **B.** Whether files can be copied quickly / 파일을 빨리 복사할 수 있는지
  - [오답 · 함정: 복사] 복사 속도와 관계없습니다. 정답의 근거: reproducibility = 재현성입니다.
- **C.** Whether the same result can be rebuilt / 같은 결과를 다시 만들 수 있는지 ✅
  - [정답] reproducibility(재현성)는 같은 결과를 다시 만들 수 있음을 뜻합니다.
- **D.** Whether many users can log in at once / 많은 사용자가 동시에 로그인하는지
  - [오답 · 함정: 접속] 접속 수와 관계없습니다. 정답의 근거: reproducibility = 재현성입니다.

<details><summary>종합 해설</summary>

정답: C. reproducibility = 재현성입니다.  
  
왜 그런가요?  
reproducibility는 같은 결과를 다시 만들 수 있음(재현성)입니다. 유동 경로만 쓰면 시간이 지나 내용이 바뀌므로 과거 장면을 재현할 수 없습니다.  
  
기억 팁: 다시 만들 수 있나.  
  
다시 볼 곳: 레슨 「버전 관리와 재현성」 2단계 '재현: 고정(pinned) 경로', 시험 영어

</details>

### Q-D3-143 · 3.4 · Beginner · 기억 · doc-verified

A pipeline note says 'versions are mapped in Ar'. What does the abbreviation Ar stand for in OpenUSD?

> 파이프라인 메모에 '버전은 Ar에서 매핑한다'고 적혀 있습니다. OpenUSD에서 Ar은 무엇의 약자입니까?

- **A.** Animation Recorder / Animation Recorder(애니메이션 기록기)
  - [오답 · 함정: 애니메이션] 애니메이션 기록과 관계없습니다. 정답의 근거: Ar = Asset Resolver(에셋 해석기)입니다.
- **B.** Attribute Registry / Attribute Registry(어트리뷰트 등록부)
  - [오답 · 함정: 글자 추측] 어트리뷰트 등록과 관계없는 약자 풀이입니다. 정답의 근거: Ar = Asset Resolver(에셋 해석기)입니다.
- **C.** Array Renderer / Array Renderer(배열 렌더러)
  - [오답 · 함정: 렌더] 렌더러가 아니라 에셋 경로를 해석하는 계층입니다. 정답의 근거: Ar = Asset Resolver(에셋 해석기)입니다.
- **D.** Asset Resolver / Asset Resolver(에셋 해석기) ✅
  - [정답] OpenUSD의 에셋 해석기(Ar, Asset Resolver)를 커스터마이즈하면 논리적 식별자를 특정 버전으로 매핑하는 방식도 쓸 수 있습니다.

<details><summary>종합 해설</summary>

정답: D. Ar = Asset Resolver(에셋 해석기)입니다.  
  
왜 그런가요?  
OpenUSD의 에셋 해석기(Ar, Asset Resolver)를 커스터마이즈하면 논리적 식별자를 특정 버전으로 매핑하는 방식도 쓸 수 있습니다.  
  
기억 팁: Ar = 주소 번역기.  
  
다시 볼 곳: 레슨 「버전 관리와 재현성」 5단계 '에셋 해석기와 승인 기록'

</details>

### Q-D3-144 · 3.4 · Intermediate · 분석 · doc-verified

A delivered scene referenced robot/latest/robot.usd. Three months later, legal asks for the exact delivered state and it looks different. Why?

> 납품 씬이 robot/latest/robot.usd를 레퍼런스했습니다. 석 달 뒤 법무팀이 납품 당시 상태를 요청했는데 모습이 다릅니다. 이유는 무엇입니까?

- **A.** USD files decay after ninety days / USD 파일은 90일 뒤 손상된다
  - [오답 · 함정: 손상] 파일이 저절로 바뀌지 않습니다. 정답의 근거: 납품에 latest를 쓰면 재현할 수 없습니다.
- **B.** latest now points elsewhere / latest가 다른 내용을 가리킴 ✅
  - [정답] 유동 경로만 쓰면 시간이 지나 내용이 바뀌므로 과거 장면을 재현할 수 없습니다.
- **C.** The renderer was upgraded since / 그사이 렌더러가 업그레이드됐다
  - [오답 · 함정: 렌더러] 핵심 원인은 경로가 가리키는 내용 변화입니다. 정답의 근거: 납품에 latest를 쓰면 재현할 수 없습니다.
- **D.** The layer stack order got reversed / 레이어 스택 순서가 뒤집혔다
  - [오답 · 함정: 순서] 순서 변경 근거가 없습니다. 정답의 근거: 납품에 latest를 쓰면 재현할 수 없습니다.

<details><summary>종합 해설</summary>

정답: B. 납품에 latest를 쓰면 재현할 수 없습니다.  
  
왜 그런가요?  
편하지만 시간이 지나면 같은 경로가 다른 내용을 가리킵니다. 유동 경로만 쓰면 시간이 지나 내용이 바뀌므로 과거 장면을 재현할 수 없습니다.  
  
기억 팁: 칠판은 지워진다.  
  
다시 볼 곳: 레슨 「버전 관리와 재현성」 1단계 '편의: 유동(floating) 경로', 2단계 '재현: 고정(pinned) 경로'

</details>

### Q-D3-145 · 3.4 · Intermediate · 분석 · doc-verified

A team saved the shot's layer stack file at review time but not the versions of the files inside. Can they reproduce the review?

> 팀이 리뷰 시점에 샷의 레이어 스택 파일은 저장했지만 안의 파일 버전은 기록하지 않았습니다. 리뷰를 재현할 수 있습니까?

- **A.** No; structure alone is not enough / 아니다, 구조만으로는 부족하다 ✅
  - [정답] 레이어 스택 구조만 저장해도, 그 안의 각 파일이 어떤 버전이었는지 모르면 재현이 불가능합니다.
- **B.** Yes, the structure fixes everything / 그렇다, 구조가 모든 것을 고정한다
  - [오답 · 함정: 구조 과신] 구조는 각 파일 내용을 고정하지 않습니다. 정답의 근거: 구조 + 각 파일의 정확한 버전이 필요합니다.
- **C.** Yes, if the stage is reopened quickly / 그렇다, 빨리 다시 열면
  - [오답 · 함정: 시간] 다시 여는 속도와 무관합니다. 정답의 근거: 구조 + 각 파일의 정확한 버전이 필요합니다.
- **D.** Only if textures are left out of it / 텍스처를 빼면 된다
  - [오답 · 함정: 범위 축소] 텍스처도 매니페스트에 포함해야 합니다. 정답의 근거: 구조 + 각 파일의 정확한 버전이 필요합니다.

<details><summary>종합 해설</summary>

정답: A. 구조 + 각 파일의 정확한 버전이 필요합니다.  
  
왜 그런가요?  
레이어 스택 구조만 저장해도, 그 안의 각 파일이 어떤 버전이었는지 모르면 재현이 불가능합니다. 따라서 리뷰나 납품 시점에는 모든 에셋과 의존성(텍스처 포함)의 정확한 버전 목록(매니페스트)을 기록해야 합니다.  
  
기억 팁: 설계도만으론 같은 집이 안 된다.  
  
다시 볼 곳: 레슨 「버전 관리와 재현성」 3단계 '구조만으로는 재현할 수 없다'

</details>

### Q-D3-146 · 3.4 · Intermediate · 적용 · doc-verified

A coordinator writes the delivery manifest by hand and keeps missing texture files. What does the lesson suggest?

> 코디네이터가 납품 매니페스트를 손으로 쓰다가 텍스처 파일을 계속 빠뜨립니다. 레슨은 무엇을 제안합니까?

- **A.** Rename textures with _approved / 텍스처 이름에 _approved 추가
  - [오답 · 함정: 이름] 이름 꼬리표는 목록을 만들어 주지 않습니다. 정답의 근거: 의존성 목록은 자동으로 모읍니다.
- **B.** Skip textures; they rarely change / 텍스처는 잘 안 바뀌니 생략
  - [오답 · 함정: 생략] 매니페스트에는 텍스처도 포함해야 합니다. 정답의 근거: 의존성 목록은 자동으로 모읍니다.
- **C.** List only the root layer's name / 루트 레이어 이름만 기록
  - [오답 · 함정: 루트만] 모든 의존성이 필요합니다. 정답의 근거: 의존성 목록은 자동으로 모읍니다.
- **D.** Auto-collect the dependencies / 의존성 자동 수집 ✅
  - [정답] 매니페스트를 손으로 만들면 빠지는 파일이 생기므로, UsdUtils.ComputeAllDependencies로 레이어·에셋·미해결 경로를 한 번에 모읍니다.

<details><summary>종합 해설</summary>

정답: D. 의존성 목록은 자동으로 모읍니다.  
  
왜 그런가요?  
버전 매니페스트를 손으로 만들면 빠지는 파일이 생깁니다. Python의 UsdUtils.ComputeAllDependencies(파일 경로)는 그 파일이 서브레이어·레퍼런스·페이로드로 연결한 레이어와 텍스처 같은 에셋, 그리고 찾지 못한 경로를 한 번에 돌려줍니다.  
  
기억 팁: 손 목록 대신 자동 수집.  
  
다시 볼 곳: 레슨 「버전 관리와 재현성」 4단계 '의존성 목록을 자동으로 모으기'

</details>

### Q-D3-147 · 3.4 · Intermediate · 적용 · doc-verified

During daily work the team uses latest paths. What should change at the moment of a client delivery?

> 평소 작업에서는 팀이 latest 경로를 씁니다. 고객 납품 시점에는 무엇을 바꿔야 합니까?

- **A.** Pin versions and record a manifest / 버전을 고정하고 매니페스트 기록 ✅
  - [정답] 작업 중에는 유동 경로가 편하지만, 납품 시점에는 고정 경로와 정확한 버전 매니페스트를 남겨야 재현할 수 있습니다.
- **B.** Keep latest; it is always correct / latest 유지, 항상 정확하다
  - [오답 · 함정: 유동 과신] latest는 시간이 지나면 다른 내용을 가리킵니다.
- **C.** Rename the folder to final_final / 폴더 이름을 final_final로 변경
  - [오답 · 함정: 이름] 이름으로는 버전이 고정되지 않습니다. 정답의 근거: 작업 = 유동, 납품 = 고정 + 매니페스트입니다.
- **D.** Delete all older versions first / 먼저 옛 버전을 모두 삭제
  - [오답 · 함정: 삭제] 옛 버전을 지우면 재현이 더 어려워집니다. 정답의 근거: 작업 = 유동, 납품 = 고정 + 매니페스트입니다.

<details><summary>종합 해설</summary>

정답: A. 작업 = 유동, 납품 = 고정 + 매니페스트입니다.  
  
왜 그런가요?  
편의를 원하면 유동 경로(latest), 재현을 원하면 고정 경로(v1.4.0)를 씁니다. 리뷰나 납품 시점에는 모든 에셋과 의존성(텍스처 포함)의 정확한 버전 목록(매니페스트)을 기록해야 합니다.  
  
기억 팁: 평소는 칠판, 납품은 사진.  
  
다시 볼 곳: 레슨 「버전 관리와 재현성」 3단계 '구조만으로는 재현할 수 없다', 핵심 먼저: 3줄 요약

</details>

### Q-D3-148 · 3.4 · Intermediate · 분석 · doc-verified

A manifest lists robot v1.4.0 and gripper v2.1.0 but not steel.png. Why is that a problem for reproducing the review?

> 매니페스트에 robot v1.4.0과 gripper v2.1.0은 있지만 steel.png가 없습니다. 리뷰 재현에 왜 문제입니까?

- **A.** Textures are dependencies too / 텍스처도 의존성이다 ✅
  - [정답] 매니페스트는 모든 에셋과 의존성(텍스처 포함)의 정확한 버전 목록이어야 하며, 텍스처가 바뀌면 같은 모습을 재현할 수 없습니다.
- **B.** PNG files cannot be versioned / PNG 파일은 버전 관리가 불가능하다
  - [오답 · 함정: 불가 오해] 텍스처도 버전을 기록할 수 있습니다. 정답의 근거: 매니페스트에는 텍스처도 포함합니다.
- **C.** Only layers belong in a manifest / 매니페스트에는 레이어만 들어간다
  - [오답 · 함정: 범위 오해] 텍스처 같은 에셋도 포함됩니다. 정답의 근거: 매니페스트에는 텍스처도 포함합니다.
- **D.** It isn't; textures never change / 문제없다, 텍스처는 안 바뀐다
  - [오답 · 함정: 불변 가정] 텍스처도 바뀔 수 있습니다. 정답의 근거: 매니페스트에는 텍스처도 포함합니다.

<details><summary>종합 해설</summary>

정답: A. 매니페스트에는 텍스처도 포함합니다.  
  
왜 그런가요?  
리뷰나 납품 시점에는 '이 결과물을 만든 모든 에셋과 의존성(텍스처 포함)의 정확한 버전 목록(매니페스트)'을 기록해야 합니다. 그림 예: 매니페스트: robot v1.4.0, gripper v2.1.0, steel.png v7.  
  
기억 팁: 재료 하나 빠지면 다른 맛.  
  
다시 볼 곳: 레슨 「버전 관리와 재현성」 3단계 '구조만으로는 재현할 수 없다'

</details>

### Q-D3-149 · 3.4 · Intermediate · 적용 · doc-verified

A supervisor wants approvals to be auditable. Which record meets the lesson's requirement?

> 슈퍼바이저가 승인 기록을 감사 가능하게 만들고 싶어 합니다. 레슨의 요구를 만족하는 기록은 무엇입니까?

- **A.** robot_approved.usd on the server / 서버에 있는 robot_approved.usd 파일
  - [오답 · 함정: 이름 승인] 이름 꼬리표는 승인 기록이 아닙니다. 정답의 근거: 누가·언제·어떤 버전이 모두 있어야 합니다.
- **B.** Kim approved robot v1.4.0 on 3/12 / Kim이 3/12에 robot v1.4.0 승인 ✅
  - [정답] 누가, 언제, 어떤 버전을 승인했는지가 기록되어야 승인 기록입니다. 누가·언제·어떤 버전이 모두 있어야 합니다.
- **C.** A green folder icon in the browser / 파일 탐색기의 초록색 폴더 아이콘
  - [오답 · 함정: 표시] 아이콘에는 누가·언제·무엇 정보가 없습니다. 정답의 근거: 누가·언제·어떤 버전이 모두 있어야 합니다.
- **D.** A chat message saying 'looks fine' / '괜찮아 보임'이라는 채팅 메시지
  - [오답 · 함정: 모호함] 어떤 버전인지 기록되지 않습니다. 정답의 근거: 누가·언제·어떤 버전이 모두 있어야 합니다.

<details><summary>종합 해설</summary>

정답: B. 누가·언제·어떤 버전이 모두 있어야 합니다.  
  
왜 그런가요?  
파일 이름에 _approved를 붙이는 것은 승인 기록이 아닙니다. 누가, 언제, 어떤 버전을 승인했는지가 기록되어야 합니다.  
  
기억 팁: 결재란 세 칸.  
  
다시 볼 곳: 레슨 「버전 관리와 재현성」 5단계 '에셋 해석기와 승인 기록'

</details>

### Q-D3-150 · 3.4 · Intermediate · 적용 · doc-verified

A studio wants shots to write 'asset:robot' and have the system pick the approved version per show. Which mechanism fits?

> 스튜디오가 샷에는 'asset:robot'만 적고 시스템이 프로젝트별 승인 버전을 고르게 하고 싶어 합니다. 어떤 방식이 맞습니까?

- **A.** A customized asset resolver (Ar) / 커스터마이즈한 에셋 해석기(Ar) ✅
  - [정답] 에셋 해석기(Ar)를 커스터마이즈하면 논리적 식별자를 특정 버전으로 매핑할 수 있습니다.
- **B.** A new sublayer per show / 프로젝트마다 새 서브레이어
  - [오답 · 함정: 레이어] 레이어는 경로를 버전으로 해석하지 않습니다. 정답의 근거: 논리 식별자 매핑은 Ar 커스터마이즈입니다.
- **C.** Renaming prims with versions / 프림 이름에 버전 붙이기
  - [오답 · 함정: 이름에 버전] 프림 이름의 버전은 경로를 바꿉니다. 정답의 근거: 논리 식별자 매핑은 Ar 커스터마이즈입니다.
- **D.** A custom Hydra render delegate / 커스텀 Hydra 렌더 델리게이트
  - [오답 · 함정: 렌더] 렌더러는 에셋 경로를 해석하지 않습니다. 정답의 근거: 논리 식별자 매핑은 Ar 커스터마이즈입니다.

<details><summary>종합 해설</summary>

정답: A. 논리 식별자 매핑은 Ar 커스터마이즈입니다.  
  
왜 그런가요?  
OpenUSD의 에셋 해석기(Ar, Asset Resolver)를 커스터마이즈하면 논리적 식별자를 특정 버전으로 매핑하는 방식도 쓸 수 있습니다.  
  
기억 팁: 이름표 → 실제 주소 번역.  
  
다시 볼 곳: 레슨 「버전 관리와 재현성」 5단계 '에셋 해석기와 승인 기록'

</details>

### Q-D3-151 · 3.4 · Intermediate · 분석 · doc-verified

One reviewer says 'pinned paths are inconvenient, let's use latest everywhere, even for deliveries'. What does the lesson say is lost?

> 한 리뷰어가 '고정 경로는 불편하니 납품까지 모두 latest를 쓰자'고 합니다. 레슨에 따르면 무엇을 잃습니까?

- **A.** The default prim of each asset / 각 에셋의 기본 프림
  - [오답 · 함정: 무관] 기본 프림과 관계없습니다. 정답의 근거: latest만 쓰면 재현성을 잃습니다.
- **B.** The ability to open files at all / 파일을 여는 능력 자체
  - [오답 · 함정: 과장] 파일은 열립니다. 내용이 바뀔 뿐입니다. 정답의 근거: latest만 쓰면 재현성을 잃습니다.
- **C.** Render speed on large scenes / 큰 씬의 렌더 속도
  - [오답 · 함정: 성능] 성능과 관계없습니다. 정답의 근거: latest만 쓰면 재현성을 잃습니다.
- **D.** Reproducing past scenes / 과거 장면 재현 ✅
  - [정답] 유동 경로만 쓰면 시간이 지나 내용이 바뀌므로 과거 장면을 재현할 수 없습니다.

<details><summary>종합 해설</summary>

정답: D. latest만 쓰면 재현성을 잃습니다.  
  
왜 그런가요?  
편의를 원하면 유동 경로(latest), 재현을 원하면 고정 경로(v1.4.0)를 씁니다. 유동 경로만 쓰면 시간이 지나 내용이 바뀌므로 과거 장면을 재현할 수 없습니다.  
  
기억 팁: 편의와 재현은 맞바꿈.  
  
다시 볼 곳: 레슨 「버전 관리와 재현성」 2단계 '재현: 고정(pinned) 경로', 핵심 먼저: 3줄 요약

</details>

### Q-D3-152 · 3.4 · Beginner · 이해 · doc-verified

Which pair correctly describes floating vs pinned references?

> 유동 레퍼런스와 고정 레퍼런스를 바르게 설명한 쌍은 무엇입니까?

- **A.** Floating is local; pinned is remote / 유동은 로컬, 고정은 원격
  - [오답 · 함정: 위치] 저장 위치 구분이 아닙니다. 정답의 근거: 유동 = 최신 추종, 고정 = 특정 버전입니다.
- **B.** Floating is binary; pinned is text / 유동은 바이너리, 고정은 텍스트
  - [오답 · 함정: 포맷] 파일 포맷과 관계없는 구분입니다. 정답의 근거: 유동 = 최신 추종, 고정 = 특정 버전입니다.
- **C.** Floating tracks newest; pinned fixes / 유동=최신, 고정=특정 버전 ✅
  - [정답] floating / pinned reference는 유동(최신을 따라감) / 고정(특정 버전) 참조입니다.
- **D.** Floating is fast; pinned is slow / 유동은 빠르고 고정은 느리다
  - [오답 · 함정: 성능] 속도 구분이 아닙니다. 정답의 근거: 유동 = 최신 추종, 고정 = 특정 버전입니다.

<details><summary>종합 해설</summary>

정답: C. 유동 = 최신 추종, 고정 = 특정 버전입니다.  
  
왜 그런가요?  
floating / pinned reference는 유동(최신을 따라감) / 고정(특정 버전) 참조입니다. 편의를 원하면 유동 경로(latest), 재현을 원하면 고정 경로(v1.4.0)를 씁니다.  
  
기억 팁: 따라가기 vs 붙잡기.  
  
다시 볼 곳: 레슨 「버전 관리와 재현성」 시험 영어, 핵심 먼저: 3줄 요약

</details>

### Q-D3-153 · 3.4 · Advanced · 분석 · 심화 · code-verified

A review stage references the same robot through a latest folder and a pinned folder, then a new robot is published to latest. What does this code print?

> 리뷰 스테이지가 같은 로봇을 latest 폴더와 고정 폴더로 레퍼런스한 뒤, latest에 새 로봇이 퍼블리시됩니다. 다음 코드는 무엇을 출력합니까?

```python
import tempfile, os
from pxr import Usd, Sdf
root = tempfile.mkdtemp()
def publish(folder, paint):
    os.makedirs(os.path.join(root, folder), exist_ok=True)
    with open(os.path.join(root, folder, "robot.usda"), "w") as f:
        f.write('#usda 1.0\n(\n    defaultPrim = "Robot"\n)\ndef "Robot"\n{\n    string paint = "%s"\n}\n' % paint)
publish("v1.4.0", "red"); publish("latest", "red")
review = Usd.Stage.CreateInMemory()
review.DefinePrim("/Floating").GetReferences().AddReference(os.path.join(root, "latest", "robot.usda"))
review.DefinePrim("/Pinned").GetReferences().AddReference(os.path.join(root, "v1.4.0", "robot.usda"))
before = review.GetAttributeAtPath("/Floating.paint").Get()
publish("latest", "blue")
Sdf.Layer.Find(os.path.join(root, "latest", "robot.usda")).Reload()
print(before, review.GetAttributeAtPath("/Floating.paint").Get(), review.GetAttributeAtPath("/Pinned.paint").Get())
```

- **A.** blue blue red
  - [오답 · 함정: 시점 혼동] 퍼블리시 전 값은 red였습니다. 정답의 근거: 유동은 바뀌고, 고정은 그대로입니다.
- **B.** red red red
  - [오답 · 함정: 유동 고정 착각] latest 레이어를 다시 읽으면 새 내용이 반영됩니다.
- **C.** red blue blue
  - [오답 · 함정: 고정 추종 착각] 고정 경로는 새 퍼블리시를 따라가지 않습니다.
- **D.** red blue red ✅
  - [정답] 유동 경로(latest)는 새 퍼블리시를 따라 blue로 바뀌고, 고정 경로(v1.4.0)는 red 그대로입니다.

<details><summary>종합 해설</summary>

정답: D. 유동은 바뀌고, 고정은 그대로입니다.  
  
왜 그런가요?  
'항상 최신 승인본을 쓰고 싶다'면 robot/latest/robot.usd 같은 유동(floating) 경로를 씁니다. 편하지만 시간이 지나면 같은 경로가 다른 내용을 가리킵니다. 재현하려면 robot/v1.4.0/robot.usd 처럼 고정(pinned)된 경로나 식별자를 씁니다.  
  
기억 팁: 칠판은 바뀌고 사진은 남는다.  
  
다시 볼 곳: 레슨 「버전 관리와 재현성」 1단계 '편의: 유동(floating) 경로', 2단계 '재현: 고정(pinned) 경로'

</details>

### Q-D3-154 · 3.4 · Advanced · 분석 · 심화 · code-verified

Before a delivery, a coordinator runs the dependency collector on robot.usda, which references gripper.usda and points at a missing steel.png. What does this code print?

> 납품 전 코디네이터가 gripper.usda를 레퍼런스하고 없는 steel.png를 가리키는 robot.usda에 의존성 수집기를 실행합니다. 다음 코드는 무엇을 출력합니까?

```python
import tempfile, os
from pxr import Usd, Sdf, UsdUtils
d = tempfile.mkdtemp()
g = Usd.Stage.CreateNew(os.path.join(d, "gripper.usda")); g.SetDefaultPrim(g.DefinePrim("/Gripper")); g.Save()
r = Usd.Stage.CreateNew(os.path.join(d, "robot.usda"))
p = r.DefinePrim("/Robot")
p.GetReferences().AddReference("./gripper.usda")
p.CreateAttribute("albedo", Sdf.ValueTypeNames.Asset).Set(Sdf.AssetPath("./steel.png"))
r.Save()
layers, assets, unresolved = UsdUtils.ComputeAllDependencies(os.path.join(d, "robot.usda"))
print(sorted(os.path.basename(l.identifier) for l in layers), [os.path.basename(u) for u in unresolved])
```

- **A.** ['robot.usda'] ['steel.png']
  - [오답 · 함정: 루트만] 레퍼런스로 연결된 gripper.usda도 레이어 목록에 들어갑니다.
- **B.** ['gripper.usda', 'robot.usda'] ['steel.png'] ✅
  - [정답] ComputeAllDependencies는 연결된 레이어 두 개와, 찾지 못한 경로인 steel.png를 따로 돌려줍니다.
- **C.** ['gripper.usda', 'robot.usda'] []
  - [오답 · 함정: 누락 무시] 찾지 못한 경로도 한 번에 돌려줍니다. 정답의 근거: 미해결 경로까지 드러나 매니페스트 누락을 막습니다.
- **D.** ['gripper.usda', 'robot.usda', 'steel.png'] []
  - [오답 · 함정: 레이어 혼동] 텍스처는 레이어가 아니며, 없는 파일은 미해결 목록에 들어갑니다.

<details><summary>종합 해설</summary>

정답: B. 미해결 경로까지 드러나 매니페스트 누락을 막습니다.  
  
왜 그런가요?  
Python의 UsdUtils.ComputeAllDependencies(파일 경로)는 그 파일이 서브레이어·레퍼런스·페이로드로 연결한 레이어와 텍스처 같은 에셋, 그리고 찾지 못한 경로를 한 번에 돌려줍니다.  
  
기억 팁: 없는 재료도 목록에 뜬다.  
  
다시 볼 곳: 레슨 「버전 관리와 재현성」 4단계 '의존성 목록을 자동으로 모으기'

</details>

### Q-D3-155 · 3.4 · Advanced · 분석 · doc-verified

An auditor finds: deliveries used latest paths, approvals are file suffixes, and manifests omit textures. Which single plan fixes all three?

> 감사관이 발견한 문제: 납품에 latest 경로 사용, 승인은 파일 접미사, 매니페스트에 텍스처 누락. 세 가지를 모두 고치는 계획은 무엇입니까?

- **A.** Keep latest but save the layer stack / latest 유지, 레이어 스택만 저장
  - [오답 · 함정: 구조만] 구조만으로는 재현할 수 없습니다. 정답의 근거: 고정 + 자동 매니페스트 + 승인 기록입니다.
- **B.** Add _final to every delivered file / 납품 파일마다 _final 추가
  - [오답 · 함정: 이름] 이름 꼬리표는 세 문제 중 어느 것도 고치지 못합니다. 정답의 근거: 고정 + 자동 매니페스트 + 승인 기록입니다.
- **C.** Pin, auto-collect deps, log approvals / 고정·의존성 자동 수집·승인 이력 기록 ✅
  - [정답] 납품은 고정 경로, 의존성은 ComputeAllDependencies로 텍스처까지 수집, 승인은 누가·언제·어떤 버전으로 기록합니다.
- **D.** Store all files in one big zip weekly / 매주 모든 파일을 큰 zip 하나로 보관
  - [오답 · 함정: 백업] 백업만으로는 승인·버전 기록이 되지 않습니다. 정답의 근거: 고정 + 자동 매니페스트 + 승인 기록입니다.

<details><summary>종합 해설</summary>

정답: C. 고정 + 자동 매니페스트 + 승인 기록입니다.  
  
왜 그런가요?  
재현을 원하면 고정 경로(v1.4.0)를 씁니다. UsdUtils.ComputeAllDependencies(파일 경로)는 연결한 레이어와 텍스처 같은 에셋, 그리고 찾지 못한 경로를 한 번에 돌려줍니다. 누가, 언제, 어떤 버전을 승인했는지가 기록되어야 합니다.  
  
기억 팁: 사진·영수증·결재란.  
  
다시 볼 곳: 레슨 「버전 관리와 재현성」 4단계 '의존성 목록을 자동으로 모으기', 5단계 '에셋 해석기와 승인 기록', 핵심 먼저: 3줄 요약

</details>

### Q-D3-156 · 3.4 · Advanced · 분석 · doc-verified

A pipeline must give artists convenience during production and give clients exact re-reviews later. Which design balances both?

> 파이프라인이 제작 중에는 아티스트에게 편의를, 나중에는 고객에게 정확한 재검토를 줘야 합니다. 둘을 모두 만족하는 설계는 무엇입니까?

- **A.** Pinned paths only, updated by hand daily / 고정 경로만 쓰고 매일 손으로 갱신
  - [오답 · 함정: 편의 상실] 매일 손 갱신은 편의를 잃고 실수가 생깁니다. 정답의 근거: 단계별로 유동과 고정을 나눠 씁니다.
- **B.** Latest while working, pin at review / 작업 중 latest, 리뷰 때 고정 ✅
  - [정답] 편의를 원하면 유동 경로, 재현을 원하면 고정 경로를 씁니다. 리뷰·납품 시점에 고정 경로와 매니페스트를 남깁니다.
- **C.** Latest paths only, plus screenshots / latest만 쓰고 스크린샷 보관
  - [오답 · 함정: 재현 상실] 스크린샷으로는 장면을 다시 열 수 없습니다. 정답의 근거: 단계별로 유동과 고정을 나눠 씁니다.
- **D.** One copy of each asset per review / 리뷰마다 에셋 사본 하나씩
  - [오답 · 함정: 사본] 사본 남발은 버전 관리가 아닙니다. 정답의 근거: 단계별로 유동과 고정을 나눠 씁니다.

<details><summary>종합 해설</summary>

정답: B. 단계별로 유동과 고정을 나눠 씁니다.  
  
왜 그런가요?  
편의를 원하면 유동 경로(latest), 재현을 원하면 고정 경로(v1.4.0)를 씁니다. 리뷰나 납품 시점에는 모든 에셋과 의존성(텍스처 포함)의 정확한 버전 목록(매니페스트)을 기록해야 합니다.  
  
기억 팁: 칠판으로 일하고 사진으로 남긴다.  
  
다시 볼 곳: 레슨 「버전 관리와 재현성」 3단계 '구조만으로는 재현할 수 없다', 핵심 먼저: 3줄 요약

</details>

### Q-D3-157 · 3.5 · Beginner · 이해 · doc-verified

A robotics team needs to store a part's mass in USD. What should they do before inventing anything new?

> 로보틱스 팀이 부품 질량을 USD에 저장해야 합니다. 새로운 것을 만들기 전에 무엇을 해야 합니까?

- **A.** Check existing schemas like UsdPhysics / 기존 스키마부터 확인 ✅
  - [정답] 먼저 UsdPhysics(질량, 조인트), UsdGeom 같은 기존 스키마에 이미 있는지 찾습니다. 표준을 쓰면 호환성이 가장 좋습니다.
- **B.** Write a custom schema in C++ right away / 바로 C++로 커스텀 스키마 작성
  - [오답 · 함정: 성급함] 기존 스키마 확인이 먼저입니다. 정답의 근거: 확장 전에 기존 스키마부터 찾습니다.
- **C.** Store it in the prim's display name / 프림 표시 이름에 저장
  - [오답 · 함정: 이름] 이름은 데이터 저장소가 아닙니다. 정답의 근거: 확장 전에 기존 스키마부터 찾습니다.
- **D.** Add a property simply named mass / 단순히 mass라는 프로퍼티 추가
  - [오답 · 함정: 네임스페이스 없음] 기존 스키마를 먼저 찾고, 커스텀이면 네임스페이스를 붙입니다.

<details><summary>종합 해설</summary>

정답: A. 확장 전에 기존 스키마부터 찾습니다.  
  
왜 그런가요?  
먼저 UsdPhysics, UsdGeom 같은 기존 스키마에 이미 있는지 찾습니다. 이미 UsdPhysics(질량, 조인트), UsdGeom(바운드, 가시성), UsdShade 등에 해당 개념이 있는지 먼저 찾습니다.  
  
기억 팁: 국가 표준 서식부터.  
  
다시 볼 곳: 레슨 「확장 결정: 커스텀 프로퍼티 vs 커스텀 스키마」 1단계 '기존 스키마부터 확인', 핵심 먼저: 3줄 요약

</details>

### Q-D3-158 · 3.5 · Beginner · 이해 · doc-verified

Why is using an existing standard schema the preferred first choice?

> 기존 표준 스키마를 쓰는 것이 우선 선택인 이유는 무엇입니까?

- **A.** Best compatibility with other tools / 다른 툴과의 호환성이 가장 좋다 ✅
  - [정답] 표준을 쓰면 다른 툴과의 호환성이 가장 좋습니다. 표준 = 호환성 최고입니다.
- **B.** It makes files several times smaller / 파일이 몇 배 작아진다
  - [오답 · 함정: 크기] 파일 크기가 이유가 아닙니다. 정답의 근거: 표준 = 호환성 최고입니다.
- **C.** It removes the need for any layers / 레이어가 전혀 필요 없어진다
  - [오답 · 함정: 레이어] 레이어 구조와 관계없습니다. 정답의 근거: 표준 = 호환성 최고입니다.
- **D.** It lets you skip documentation forever / 문서화를 영원히 생략할 수 있다
  - [오답 · 함정: 문서화] 문서화 생략이 이유가 아닙니다. 정답의 근거: 표준 = 호환성 최고입니다.

<details><summary>종합 해설</summary>

정답: A. 표준 = 호환성 최고입니다.  
  
왜 그런가요?  
이미 UsdPhysics(질량, 조인트), UsdGeom(바운드, 가시성), UsdShade 등에 해당 개념이 있는지 먼저 찾습니다. 표준을 쓰면 다른 툴과의 호환성이 가장 좋습니다.  
  
기억 팁: 모두가 아는 서식.  
  
다시 볼 곳: 레슨 「확장 결정: 커스텀 프로퍼티 vs 커스텀 스키마」 1단계 '기존 스키마부터 확인'

</details>

### Q-D3-159 · 3.5 · Beginner · 기억 · doc-verified

In a .usda file you see 'custom float sss:maxPayloadKg = 25'. What does the custom keyword tell you?

> .usda 파일에서 'custom float sss:maxPayloadKg = 25'를 봅니다. custom 키워드는 무엇을 알려 줍니까?

- **A.** The value was edited by a customer / 고객이 값을 편집했다
  - [오답 · 함정: 일상 의미] custom은 고객과 관계없습니다. 정답의 근거: custom = 스키마에 없는 프로퍼티입니다.
- **B.** It isn't defined by the prim's schema / 프림 스키마에 정의되지 않았다 ✅
  - [정답] USDA에서 custom 키워드는 그 프로퍼티가 프림의 스키마에 정의되지 않은 것이라는 표시입니다.
- **C.** The value is locked from overrides / 값이 오버라이드로부터 잠겼다
  - [오답 · 함정: 잠금] 잠금을 뜻하지 않습니다. 정답의 근거: custom = 스키마에 없는 프로퍼티입니다.
- **D.** The property is hidden in viewers / 뷰어에서 프로퍼티가 숨겨진다
  - [오답 · 함정: 숨김] 표시 여부와 관계없습니다. 정답의 근거: custom = 스키마에 없는 프로퍼티입니다.

<details><summary>종합 해설</summary>

정답: B. custom = 스키마에 없는 프로퍼티입니다.  
  
왜 그런가요?  
USDA에서 custom 키워드는 그 프로퍼티가 프림의 스키마에 정의되지 않은 것이라는 표시입니다. custom property는 스키마에 없는, 직접 추가한 프로퍼티입니다.  
  
기억 팁: custom = 스키마 밖.  
  
다시 볼 곳: 레슨 「확장 결정: 커스텀 프로퍼티 vs 커스텀 스키마」 2단계 '커스텀 프로퍼티: 빠르고 가볍다', 시험 영어

</details>

### Q-D3-160 · 3.5 · Beginner · 기억 · doc-verified

A tool-specific value will be read only by one in-house planner. What is often enough?

> 도구 전용 값을 사내 플래너 하나만 읽습니다. 무엇이면 충분한 경우가 많습니까?

- **A.** A fork of the UsdGeom schema module / UsdGeom 스키마 모듈 포크
  - [오답 · 함정: 표준 수정] 표준을 고쳐 쓰는 방법은 권장되지 않습니다. 정답의 근거: 한 툴 전용 = 네임스페이스 커스텀 프로퍼티입니다.
- **B.** A new codeless schema for every value / 값마다 새 코드리스 스키마
  - [오답 · 함정: 과잉] 한 툴만 쓰면 스키마는 과한 선택입니다. 정답의 근거: 한 툴 전용 = 네임스페이스 커스텀 프로퍼티입니다.
- **C.** A namespaced custom property + docs / 네임스페이스 커스텀 프로퍼티 ✅
  - [정답] 특정 툴 한 곳에서만 쓰는 데이터라면 네임스페이스를 붙인 커스텀 프로퍼티(예: sss:maxPayloadKg)와 문서화로 충분할 수 있습니다.
- **D.** A separate file format for the planner / 플래너 전용 별도 파일 포맷
  - [오답 · 함정: 포맷] 새 포맷은 필요 없습니다. 정답의 근거: 한 툴 전용 = 네임스페이스 커스텀 프로퍼티입니다.

<details><summary>종합 해설</summary>

정답: C. 한 툴 전용 = 네임스페이스 커스텀 프로퍼티입니다.  
  
왜 그런가요?  
한 툴만 쓰는 데이터는 네임스페이스를 붙인 커스텀 프로퍼티로 충분할 수 있습니다. 네임스페이스를 붙인 커스텀 프로퍼티(예: sss:maxPayloadKg)와 문서화로 충분할 수 있습니다.  
  
기억 팁: 잠깐 메모 = 포스트잇.  
  
다시 볼 곳: 레슨 「확장 결정: 커스텀 프로퍼티 vs 커스텀 스키마」 2단계 '커스텀 프로퍼티: 빠르고 가볍다', 핵심 먼저: 3줄 요약

</details>

### Q-D3-161 · 3.5 · Beginner · 기억 · doc-verified

A release note says the new SSS schema 'ships codeless'. What does that tell an integrator?

> 릴리스 노트에 새 SSS 스키마가 '코드리스로 배포된다'고 적혀 있습니다. 통합 담당자에게 무엇을 알려 줍니까?

- **A.** It runs from definition files only / 정의 파일만으로 동작하는 스키마 ✅
  - [정답] 코드리스 스키마는 C++ 코드 없이 생성된 정의 파일만으로 동작하는 스키마입니다.
- **B.** A schema that stores no properties / 프로퍼티를 저장하지 않는 스키마
  - [오답 · 함정: 빈 스키마] 프로퍼티를 정의할 수 있습니다. 정답의 근거: codeless = C++ 없이 정의 파일만입니다.
- **C.** A schema hidden from all applications / 모든 앱에서 숨겨진 스키마
  - [오답 · 함정: 숨김] 숨김을 뜻하지 않습니다. 정답의 근거: codeless = C++ 없이 정의 파일만입니다.
- **D.** A schema written in Python by hand / Python으로 손수 작성한 스키마
  - [오답 · 함정: 언어 혼동] C++ 클래스 없이 정의 데이터로 등록되는 방식입니다.

<details><summary>종합 해설</summary>

정답: A. codeless = C++ 없이 정의 파일만입니다.  
  
왜 그런가요?  
C++ 코드 없이 생성된 정의 파일만으로 동작하는 코드리스(codeless) 스키마 방식도 있습니다. codeless schema는 C++ 코드 없이 정의 파일만으로 동작하는 스키마입니다.  
  
기억 팁: 코드 없는 사내 양식.  
  
다시 볼 곳: 레슨 「확장 결정: 커스텀 프로퍼티 vs 커스텀 스키마」 3단계 '커스텀 스키마: 여러 소비자가 같은 의미로', 시험 영어

</details>

### Q-D3-162 · 3.5 · Beginner · 이해 · doc-verified

In the memo-form-standard analogy, what does a company form that every department fills in the same way stand for?

> 메모장·사내 양식·국가 표준 비유에서 모든 부서가 같은 방식으로 채우는 사내 양식은 무엇을 뜻합니까?

- **A.** An existing schema / 이미 있는 기존 스키마
  - [오답 · 함정: 표준] 국가 표준 서식이 기존 스키마입니다. 정답의 근거: 사내 양식 = 커스텀 스키마입니다.
- **B.** A sticky-note property / 포스트잇 같은 프로퍼티
  - [오답 · 함정: 메모] 포스트잇은 커스텀 프로퍼티입니다. 정답의 근거: 사내 양식 = 커스텀 스키마입니다.
- **C.** A custom schema / 커스텀 스키마 ✅
  - [정답] 여러 부서가 같은 칸을 같은 뜻으로 채워야 하면 사내 양식(커스텀 스키마)을 만듭니다.
- **D.** A renamed prim path / 이름을 바꾼 프림 경로
  - [오답 · 함정: 무관] 비유에 없는 요소입니다. 정답의 근거: 사내 양식 = 커스텀 스키마입니다.

<details><summary>종합 해설</summary>

정답: C. 사내 양식 = 커스텀 스키마입니다.  
  
왜 그런가요?  
잠깐 쓸 메모는 포스트잇(커스텀 프로퍼티)이면 됩니다. 여러 부서가 같은 칸을 같은 뜻으로 채워야 하면 사내 양식(커스텀 스키마)을 만듭니다.  
  
기억 팁: 포스트잇 / 사내 양식 / 국가 표준.  
  
다시 볼 곳: 레슨 「확장 결정: 커스텀 프로퍼티 vs 커스텀 스키마」 쉬운 비유: 메모장, 사내 양식, 국가 표준 서식

</details>

### Q-D3-163 · 3.5 · Beginner · 기억 · doc-verified

In the property name sss:maxPayloadKg, what is 'sss:'?

> 프로퍼티 이름 sss:maxPayloadKg에서 'sss:'는 무엇입니까?

- **A.** A layer identifier / 레이어 식별자
  - [오답 · 함정: 레이어] 레이어 경로가 아닙니다. 정답의 근거: 콜론 앞부분은 네임스페이스입니다.
- **B.** A file extension / 파일 확장자
  - [오답 · 함정: 확장자] 파일 확장자가 아닙니다. 정답의 근거: 콜론 앞부분은 네임스페이스입니다.
- **C.** A unit of mass / 질량 단위 표기법
  - [오답 · 함정: 단위] 단위는 이름 끝 Kg로 표현됐을 뿐입니다. 정답의 근거: 콜론 앞부분은 네임스페이스입니다.
- **D.** A namespace prefix / 네임스페이스 ✅
  - [정답] namespace는 이름 앞에 붙이는 구분자(sss:, physics:)이며 이름 충돌을 막습니다.

<details><summary>종합 해설</summary>

정답: D. 콜론 앞부분은 네임스페이스입니다.  
  
왜 그런가요?  
namespace는 이름 앞에 붙이는 구분자(sss:, physics:)입니다. 네임스페이스를 붙인 커스텀 프로퍼티(예: sss:maxPayloadKg)와 문서화로 충분할 수 있습니다.  
  
기억 팁: 성(姓)처럼 앞에 붙는 구분자.  
  
다시 볼 곳: 레슨 「확장 결정: 커스텀 프로퍼티 vs 커스텀 스키마」 2단계 '커스텀 프로퍼티: 빠르고 가볍다', 시험 영어

</details>

### Q-D3-164 · 3.5 · Beginner · 이해 · doc-verified

What does a custom property NOT give you that a schema would?

> 커스텀 프로퍼티가 스키마와 달리 주지 않는 것은 무엇입니까?

- **A.** The ability to hold any value / 값을 담는 능력
  - [오답 · 함정: 저장 불가 오해] 커스텀 프로퍼티도 값을 담습니다. 정답의 근거: 커스텀 프로퍼티는 규칙을 강제하지 않습니다.
- **B.** Enforced type, default, validation / 강제 타입·기본값·검증 ✅
  - [정답] 커스텀 프로퍼티는 빠르고 가볍지만, 타입·기본값·검증 규칙이 강제되지 않습니다.
- **C.** A name readable in USDA files / USDA에서 읽을 수 있는 이름
  - [오답 · 함정: 가독성] 이름은 USDA에 그대로 보입니다. 정답의 근거: 커스텀 프로퍼티는 규칙을 강제하지 않습니다.
- **D.** Support for overrides in layers / 레이어 오버라이드 지원
  - [오답 · 함정: 오버라이드] 커스텀 프로퍼티도 오버라이드할 수 있습니다. 정답의 근거: 커스텀 프로퍼티는 규칙을 강제하지 않습니다.

<details><summary>종합 해설</summary>

정답: B. 커스텀 프로퍼티는 규칙을 강제하지 않습니다.  
  
왜 그런가요?  
특정 툴 한 곳에서만 쓰는 데이터라면 네임스페이스를 붙인 커스텀 프로퍼티와 문서화로 충분할 수 있습니다. 빠르고 가볍지만, 타입·기본값·검증 규칙이 강제되지 않습니다.  
  
기억 팁: 포스트잇엔 칸 규칙이 없다.  
  
다시 볼 곳: 레슨 「확장 결정: 커스텀 프로퍼티 vs 커스텀 스키마」 2단계 '커스텀 프로퍼티: 빠르고 가볍다'

</details>

### Q-D3-165 · 3.5 · Intermediate · 적용 · doc-verified

A simulator, a validation tool, and a review tool must all read 'grip force limit' with the same meaning. Which extension path fits?

> 시뮬레이터, 검증 툴, 리뷰 툴이 모두 '그립 힘 한계'를 같은 의미로 읽어야 합니다. 어떤 확장 방법이 맞습니까?

- **A.** A note in the prim's comment field / 프림 주석 칸의 메모
  - [오답 · 함정: 주석] 주석은 소비자가 읽을 데이터가 아닙니다. 정답의 근거: 여러 소비자 + 같은 의미 = 커스텀 스키마 고려입니다.
- **B.** An unnamespaced 'force' property / 네임스페이스 없는 'force' 프로퍼티
  - [오답 · 함정: 일반 이름] 일반 이름은 충돌하고 의미가 강제되지 않습니다. 정답의 근거: 여러 소비자 + 같은 의미 = 커스텀 스키마 고려입니다.
- **C.** Consider a custom schema / 커스텀 스키마를 고려 ✅
  - [정답] 여러 소비자(시뮬레이터, 검증 툴, 리뷰 툴)가 같은 의미로 데이터를 읽어야 한다면 커스텀 스키마를 고려합니다.
- **D.** A different value per tool's copy / 툴마다 다른 사본에 다른 값
  - [오답 · 함정: 사본] 같은 의미를 공유하지 못합니다. 정답의 근거: 여러 소비자 + 같은 의미 = 커스텀 스키마 고려입니다.

<details><summary>종합 해설</summary>

정답: C. 여러 소비자 + 같은 의미 = 커스텀 스키마 고려입니다.  
  
왜 그런가요?  
여러 소비자(시뮬레이터, 검증 툴, 리뷰 툴)가 같은 의미로 데이터를 읽어야 한다면 커스텀 스키마를 고려합니다. 프로퍼티 이름·타입·폴백 값이 정의되고, API 스키마 형태로 기존 프림에 적용할 수도 있습니다.  
  
기억 팁: 여러 부서 = 사내 양식.  
  
다시 볼 곳: 레슨 「확장 결정: 커스텀 프로퍼티 vs 커스텀 스키마」 3단계 '커스텀 스키마: 여러 소비자가 같은 의미로'

</details>

### Q-D3-166 · 3.5 · Intermediate · 분석 · doc-verified

A team publishes a custom schema and expects a partner's viewer to understand it immediately. What will actually happen?

> 팀이 커스텀 스키마를 배포하고 협력사 뷰어가 바로 이해하리라 기대합니다. 실제로는 어떻게 됩니까?

- **A.** The file will refuse to open there / 그곳에서 파일이 열리지 않는다
  - [오답 · 함정: 열기 실패] 파일은 열릴 수 있지만 의미를 해석하지 못합니다. 정답의 근거: 스키마는 소비자마다 플러그인이 필요합니다.
- **B.** Every viewer understands it at once / 모든 뷰어가 즉시 의미를 이해한다
  - [오답 · 함정: 자동 이해] 자동으로 이해하지 않습니다. 정답의 근거: 스키마는 소비자마다 플러그인이 필요합니다.
- **C.** The viewer needs the plugin and logic / 플러그인과 해석 로직 필요 ✅
  - [정답] 스키마를 만들었다고 해서 다른 애플리케이션이 자동으로 그 의미를 이해하지는 않습니다. 각 소비자가 플러그인을 설치하고 해석 로직을 구현해야 합니다.
- **D.** USD converts it to a standard schema / USD가 표준 스키마로 변환한다
  - [오답 · 함정: 자동 변환] 그런 자동 변환은 없습니다. 정답의 근거: 스키마는 소비자마다 플러그인이 필요합니다.

<details><summary>종합 해설</summary>

정답: C. 스키마는 소비자마다 플러그인이 필요합니다.  
  
왜 그런가요?  
스키마를 만들었다고 해서 다른 애플리케이션이 자동으로 그 의미를 이해하지는 않습니다. 각 소비자가 스키마 플러그인을 설치하고 해석 로직을 구현해야 합니다.  
  
기억 팁: 양식을 만들어도 읽는 법은 각자 배워야.  
  
다시 볼 곳: 레슨 「확장 결정: 커스텀 프로퍼티 vs 커스텀 스키마」 4단계 '스키마에는 책임이 따른다'

</details>

### Q-D3-167 · 3.5 · Intermediate · 분석 · doc-verified

A lead wants five new custom schemas this sprint. What cost does the lesson remind them about?

> 리드가 이번 스프린트에 커스텀 스키마 다섯 개를 새로 만들려 합니다. 레슨이 상기시키는 비용은 무엇입니까?

- **A.** Schemas need a paid license to use / 스키마 사용에 유료 라이선스가 필요
  - [오답 · 함정: 비용 오해] 라이선스 비용 문제가 아닙니다. 정답의 근거: 스키마에는 유지보수 책임이 따릅니다.
- **B.** USD limits a stage to one schema / USD는 스테이지당 스키마 하나로 제한
  - [오답 · 함정: 제한 오해] 그런 제한은 없습니다. 정답의 근거: 스키마에는 유지보수 책임이 따릅니다.
- **C.** Schemas make files read-only forever / 스키마는 파일을 영구 읽기 전용으로 만든다
  - [오답 · 함정: 잠금] 그런 효과는 없습니다. 정답의 근거: 스키마에는 유지보수 책임이 따릅니다.
- **D.** Ongoing upkeep: release, versions, docs / 배포·버전·문서화 유지 책임 ✅
  - [정답] 스키마를 만들면 배포·버전 관리·문서화 등 유지보수 책임이 생깁니다. 스키마에는 유지보수 책임이 따릅니다.

<details><summary>종합 해설</summary>

정답: D. 스키마에는 유지보수 책임이 따릅니다.  
  
왜 그런가요?  
스키마를 만들면 배포·버전 관리·문서화 등 유지보수 책임이 생깁니다. 각 소비자가 스키마 플러그인을 설치하고 해석 로직을 구현해야 합니다.  
  
기억 팁: 양식은 만들면 관리해야.  
  
다시 볼 곳: 레슨 「확장 결정: 커스텀 프로퍼티 vs 커스텀 스키마」 4단계 '스키마에는 책임이 따른다'

</details>

### Q-D3-168 · 3.5 · Intermediate · 적용 · doc-verified

A script needs to store 'last calibration date' for one internal tool. Which property name follows the lesson?

> 스크립트가 사내 툴 하나를 위해 '마지막 보정 날짜'를 저장해야 합니다. 레슨을 따르는 프로퍼티 이름은 무엇입니까?

- **A.** sss:lastCalibrationDate ✅
  - [정답] 커스텀 프로퍼티에는 네임스페이스를 붙여 이름 충돌을 막습니다. 일반 이름만 쓰는 것은 흔한 실수입니다.
- **B.** calibrationDateValue
  - [오답 · 함정: 일반 이름] 네임스페이스 없는 일반 이름은 충돌 위험이 큽니다.
- **C.** lastCalibrationDate
  - [오답 · 함정: 접두사 없음] 네임스페이스가 없습니다. 정답의 근거: 커스텀 프로퍼티에는 자기 네임스페이스를 붙입니다.
- **D.** physics:calibrationDate
  - [오답 · 함정: 엉뚱한 네임스페이스] 표준 영역의 네임스페이스를 빌려 쓰면 혼동됩니다.

<details><summary>종합 해설</summary>

정답: A. 커스텀 프로퍼티에는 자기 네임스페이스를 붙입니다.  
  
왜 그런가요?  
특정 툴 한 곳에서만 쓰는 데이터라면, 네임스페이스를 붙인 커스텀 프로퍼티(예: sss:maxPayloadKg)와 문서화로 충분할 수 있습니다. namespace는 이름 앞에 붙이는 구분자(sss:, physics:)입니다.  
  
기억 팁: 내 성(姓)을 붙인다.  
  
다시 볼 곳: 레슨 「확장 결정: 커스텀 프로퍼티 vs 커스텀 스키마」 2단계 '커스텀 프로퍼티: 빠르고 가볍다', 시험 영어

</details>

### Q-D3-169 · 3.5 · Intermediate · 분석 · doc-verified

A team uses custom properties for data shared by three tools, and each tool reads the values with a different type. Which limitation caused this?

> 팀이 세 툴이 공유하는 데이터에 커스텀 프로퍼티를 썼더니 툴마다 값을 다른 타입으로 읽습니다. 어떤 한계 때문입니까?

- **A.** USD stores all values as text / USD는 모든 값을 텍스트로 저장한다
  - [오답 · 함정: 저장 오해] 값은 타입을 가집니다. 정답의 근거: 공유 데이터에는 강제 규칙이 있는 스키마를 고려합니다.
- **B.** Schemas can't define types either / 스키마도 타입을 정할 수 없다
  - [오답 · 함정: 스키마 오해] 스키마는 이름·타입·폴백을 정의합니다. 정답의 근거: 공유 데이터에는 강제 규칙이 있는 스키마를 고려합니다.
- **C.** Custom props don't enforce types / 커스텀 프로퍼티는 타입을 강제하지 않음 ✅
  - [정답] 커스텀 프로퍼티는 빠르고 가볍지만 타입·기본값·검증 규칙이 강제되지 않습니다. 여러 소비자라면 스키마를 고려합니다.
- **D.** Three tools can't share one stage / 세 툴은 한 스테이지를 공유 못 한다
  - [오답 · 함정: 공유 불가] 공유는 가능합니다. 정답의 근거: 공유 데이터에는 강제 규칙이 있는 스키마를 고려합니다.

<details><summary>종합 해설</summary>

정답: C. 공유 데이터에는 강제 규칙이 있는 스키마를 고려합니다.  
  
왜 그런가요?  
빠르고 가볍지만, 타입·기본값·검증 규칙이 강제되지 않습니다. 여러 소비자(시뮬레이터, 검증 툴, 리뷰 툴)가 같은 의미로 데이터를 읽어야 한다면 커스텀 스키마를 고려합니다.  
  
기억 팁: 포스트잇은 칸이 없다.  
  
다시 볼 곳: 레슨 「확장 결정: 커스텀 프로퍼티 vs 커스텀 스키마」 2단계 '커스텀 프로퍼티: 빠르고 가볍다', 3단계 '커스텀 스키마: 여러 소비자가 같은 의미로'

</details>

### Q-D3-170 · 3.5 · Intermediate · 적용 · doc-verified

A team wants its new 'safety zone' data added to existing Mesh and Xform prims without changing their types. Which schema form does the lesson mention?

> 팀이 새 '안전 구역' 데이터를 기존 Mesh·Xform 프림의 타입을 바꾸지 않고 붙이고 싶어 합니다. 레슨이 언급한 스키마 형태는 무엇입니까?

- **A.** A copy of each prim per zone / 구역마다 프림 사본 생성
  - [오답 · 함정: 사본] 사본은 같은 데이터를 공유하지 못합니다. 정답의 근거: 기존 프림에 덧붙이려면 API 스키마 형태입니다.
- **B.** A new file format for zones / 구역용 새 파일 포맷
  - [오답 · 함정: 포맷] 포맷을 바꿀 필요가 없습니다. 정답의 근거: 기존 프림에 덧붙이려면 API 스키마 형태입니다.
- **C.** Renaming every prim to Zone / 모든 프림 이름을 Zone으로 변경
  - [오답 · 함정: 이름] 이름 변경은 데이터를 붙이는 방법이 아닙니다. 정답의 근거: 기존 프림에 덧붙이려면 API 스키마 형태입니다.
- **D.** An API schema on the prims / 프림에 적용하는 API 스키마 ✅
  - [정답] 커스텀 스키마는 API 스키마 형태로 기존 프림에 적용할 수도 있습니다.

<details><summary>종합 해설</summary>

정답: D. 기존 프림에 덧붙이려면 API 스키마 형태입니다.  
  
왜 그런가요?  
여러 소비자가 같은 의미로 데이터를 읽어야 한다면 커스텀 스키마를 고려합니다. 프로퍼티 이름·타입·폴백 값이 정의되고, API 스키마 형태로 기존 프림에 적용할 수도 있습니다.  
  
기억 팁: 타입은 그대로, 기능만 덧붙이기.  
  
다시 볼 곳: 레슨 「확장 결정: 커스텀 프로퍼티 vs 커스텀 스키마」 3단계 '커스텀 스키마: 여러 소비자가 같은 의미로'

</details>

### Q-D3-171 · 3.5 · Intermediate · 분석 · doc-verified

A developer defines a custom 'RobotMass' schema without checking UsdPhysics. What mistake did they make?

> 개발자가 UsdPhysics를 확인하지 않고 커스텀 'RobotMass' 스키마를 정의했습니다. 어떤 실수를 했습니까?

- **A.** Documented the schema well / 스키마를 잘 문서화함
  - [오답 · 함정: 문서화] 문서화는 필요한 일입니다. 정답의 근거: 질량은 UsdPhysics에 이미 있습니다.
- **B.** Used a namespace on the name / 이름에 네임스페이스를 씀
  - [오답 · 함정: 네임스페이스] 네임스페이스는 좋은 관행입니다. 정답의 근거: 질량은 UsdPhysics에 이미 있습니다.
- **C.** Wrote the schema as codeless / 스키마를 코드리스로 만듦
  - [오답 · 함정: 코드리스] 코드리스 방식 자체는 문제가 아닙니다. 정답의 근거: 질량은 UsdPhysics에 이미 있습니다.
- **D.** Skipped existing-schema check / 기존 스키마 확인을 건너뜀 ✅
  - [정답] 질량은 이미 UsdPhysics에 있는 개념입니다. 기존 스키마를 확인하지 않고 바로 커스텀 스키마를 만드는 것은 흔한 실수입니다.

<details><summary>종합 해설</summary>

정답: D. 질량은 UsdPhysics에 이미 있습니다.  
  
왜 그런가요?  
먼저 UsdPhysics, UsdGeom 같은 기존 스키마에 이미 있는지 찾습니다. 이미 UsdPhysics(질량, 조인트), UsdGeom(바운드, 가시성), UsdShade 등에 해당 개념이 있는지 먼저 찾습니다.  
  
기억 팁: 있는 서식을 다시 만들지 않는다.  
  
다시 볼 곳: 레슨 「확장 결정: 커스텀 프로퍼티 vs 커스텀 스키마」 1단계 '기존 스키마부터 확인', 핵심 먼저: 3줄 요약

</details>

### Q-D3-172 · 3.5 · Intermediate · 적용 · doc-verified

A studio needs a shared schema but has no C++ build pipeline for plugins. Which option does the lesson mention?

> 스튜디오에 공유 스키마가 필요하지만 플러그인용 C++ 빌드 파이프라인이 없습니다. 레슨이 언급한 방법은 무엇입니까?

- **A.** A schema in the file name / 파일 이름 안의 스키마
  - [오답 · 함정: 이름] 파일 이름은 스키마가 아닙니다. 정답의 근거: C++ 없이도 코드리스 스키마가 가능합니다.
- **B.** A codeless schema / 코드리스 스키마 ✅
  - [정답] C++ 코드 없이 생성된 정의 파일만으로 동작하는 코드리스(codeless) 스키마 방식도 있습니다.
- **C.** An unnamespaced property / 네임스페이스 없는 프로퍼티
  - [오답 · 함정: 일반 이름] 공유 의미를 강제하지 못합니다. 정답의 근거: C++ 없이도 코드리스 스키마가 가능합니다.
- **D.** A Hydra render plugin / Hydra 렌더 플러그인
  - [오답 · 함정: 렌더] 렌더 플러그인은 스키마가 아닙니다. 정답의 근거: C++ 없이도 코드리스 스키마가 가능합니다.

<details><summary>종합 해설</summary>

정답: B. C++ 없이도 코드리스 스키마가 가능합니다.  
  
왜 그런가요?  
C++ 코드 없이 생성된 정의 파일만으로 동작하는 코드리스(codeless) 스키마 방식도 있습니다.  
  
기억 팁: 코드 없이 양식 등록.  
  
다시 볼 곳: 레슨 「확장 결정: 커스텀 프로퍼티 vs 커스텀 스키마」 3단계 '커스텀 스키마: 여러 소비자가 같은 의미로'

</details>

### Q-D3-173 · 3.5 · Intermediate · 분석 · doc-verified

Two vendors each add an unnamespaced custom property called 'speed' to the same robot, with different meanings. What problem does the lesson warn about?

> 두 벤더가 같은 로봇에 의미가 다른 네임스페이스 없는 커스텀 프로퍼티 'speed'를 각각 추가합니다. 레슨이 경고하는 문제는 무엇입니까?

- **A.** USD merges both meanings safely / USD가 두 의미를 안전하게 합친다
  - [오답 · 함정: 자동 병합] USD는 의미를 구분하지 못합니다. 정답의 근거: 커스텀 프로퍼티에는 네임스페이스를 붙입니다.
- **B.** Speed values can't be overridden / speed 값은 오버라이드할 수 없다
  - [오답 · 함정: 기능 오해] 오버라이드 가능 여부의 문제가 아닙니다. 정답의 근거: 커스텀 프로퍼티에는 네임스페이스를 붙입니다.
- **C.** The robot will be deactivated / 로봇이 비활성화된다
  - [오답 · 함정: 비활성] 그런 일은 생기지 않습니다. 정답의 근거: 커스텀 프로퍼티에는 네임스페이스를 붙입니다.
- **D.** Name collision without a namespace / 네임스페이스 없이 이름이 충돌 ✅
  - [정답] 네임스페이스 없이 일반적인 이름(mass, speed)으로 커스텀 프로퍼티를 만들면 이름이 충돌합니다. 네임스페이스는 이를 막습니다.

<details><summary>종합 해설</summary>

정답: D. 커스텀 프로퍼티에는 네임스페이스를 붙입니다.  
  
왜 그런가요?  
namespace는 이름 앞에 붙이는 구분자(sss:, physics:)입니다. 한 툴만 쓰는 데이터는 네임스페이스를 붙인 커스텀 프로퍼티로 충분할 수 있습니다.  
  
기억 팁: 성 없는 이름은 겹친다.  
  
다시 볼 곳: 레슨 「확장 결정: 커스텀 프로퍼티 vs 커스텀 스키마」 시험 영어, 핵심 먼저: 3줄 요약

</details>

### Q-D3-174 · 3.5 · Advanced · 분석 · 심화 · code-verified

A pipeline script inspects a crate's authored properties. What does this code print?

> 파이프라인 스크립트가 상자 프림의 작성된 프로퍼티를 검사합니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, UsdGeom, Sdf
depot = Usd.Stage.CreateInMemory()
crate = UsdGeom.Cube.Define(depot, "/Depot/Crate")
limit = crate.GetPrim().CreateAttribute("sss:maxPayloadKg", Sdf.ValueTypeNames.Float)
limit.Set(25.0)
crate.GetSizeAttr().Set(2.0)
print(limit.IsCustom(), crate.GetSizeAttr().IsCustom(), limit.GetNamespace(), limit.GetBaseName())
```

- **A.** True True sss maxPayloadKg
  - [오답 · 함정: 작성 = custom] 값을 작성했다고 스키마 프로퍼티가 custom이 되지 않습니다.
- **B.** False True sss maxPayloadKg
  - [오답 · 함정: 반대] 스키마 프로퍼티인 size가 custom이 아닙니다. 정답의 근거: 스키마 밖 프로퍼티만 custom입니다.
- **C.** True False sss maxPayloadKg ✅
  - [정답] sss:maxPayloadKg는 스키마에 없는 커스텀 프로퍼티라 IsCustom()이 True이고, Cube 스키마의 size는 False입니다. 네임스페이스는 sss, 기본 이름은 maxPayloadKg입니다.
- **D.** True False maxPayloadKg sss
  - [오답 · 함정: 순서 혼동] GetNamespace가 콜론 앞, GetBaseName이 뒤를 돌려줍니다.

<details><summary>종합 해설</summary>

정답: C. 스키마 밖 프로퍼티만 custom입니다.  
  
왜 그런가요?  
USDA에서 custom 키워드는 그 프로퍼티가 프림의 스키마에 정의되지 않은 것이라는 표시입니다. namespace는 이름 앞에 붙이는 구분자(sss:, physics:)입니다.  
  
기억 팁: 스키마 안 = custom 아님.  
  
다시 볼 곳: 레슨 「확장 결정: 커스텀 프로퍼티 vs 커스텀 스키마」 2단계 '커스텀 프로퍼티: 빠르고 가볍다', 시험 영어

</details>

### Q-D3-175 · 3.5 · Advanced · 분석 · 심화 · code-verified

Only one crate got a custom load limit. A second, untouched Cube is queried. What does this code print?

> 상자 하나에만 커스텀 적재 한계를 작성했습니다. 손대지 않은 두 번째 Cube를 조회합니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, UsdGeom, Sdf
yard = Usd.Stage.CreateInMemory()
first = UsdGeom.Cube.Define(yard, "/Yard/CrateA")
first.GetPrim().CreateAttribute("sss:maxPayloadKg", Sdf.ValueTypeNames.Float).Set(40.0)
second = UsdGeom.Cube.Define(yard, "/Yard/CrateB")
print(second.GetSizeAttr().Get(), second.GetPrim().GetAttribute("sss:maxPayloadKg").IsValid())
```

- **A.** 2.0 True
  - [오답 · 함정: 공유 착각] 커스텀 프로퍼티는 다른 프림에 자동으로 생기지 않습니다.
- **B.** 2.0 False ✅
  - [정답] Cube 스키마가 정의한 size는 작성하지 않아도 폴백 2.0이 있지만, 커스텀 프로퍼티는 스키마에 없으므로 작성하지 않은 프림에는 존재하지 않습니다.
- **C.** None False
  - [오답 · 함정: 폴백 무시] 스키마 프로퍼티에는 폴백 값이 정의되어 있습니다. 정답의 근거: 스키마는 폴백을 주고, 커스텀 프로퍼티는 주지 않습니다.
- **D.** None True
  - [오답 · 함정: 둘 다 반대] 스키마는 폴백을 주고 커스텀은 기본값을 강제하지 않습니다.

<details><summary>종합 해설</summary>

정답: B. 스키마는 폴백을 주고, 커스텀 프로퍼티는 주지 않습니다.  
  
왜 그런가요?  
커스텀 프로퍼티는 빠르고 가볍지만, 타입·기본값·검증 규칙이 강제되지 않습니다. 커스텀 스키마는 프로퍼티 이름·타입·폴백 값이 정의됩니다.  
  
기억 팁: 양식엔 기본 칸, 포스트잇엔 없음.  
  
다시 볼 곳: 레슨 「확장 결정: 커스텀 프로퍼티 vs 커스텀 스키마」 2단계 '커스텀 프로퍼티: 빠르고 가볍다', 3단계 '커스텀 스키마: 여러 소비자가 같은 의미로'

</details>

### Q-D3-176 · 3.5 · Advanced · 분석 · doc-verified

Three proposals: (1) store joint limits in UsdPhysics, (2) store a planner-only flag as sss:skipPlanning, (3) create a schema for a value used by sim, QA, and review. Which assessment matches the lesson?

> 세 제안: (1) 조인트 한계는 UsdPhysics에 저장, (2) 플래너 전용 플래그는 sss:skipPlanning으로 저장, (3) 시뮬레이션·QA·리뷰가 함께 쓰는 값은 스키마 생성. 레슨에 맞는 평가는 무엇입니까?

- **A.** Only (3); always build schemas / (3)만 맞다, 항상 스키마를 만든다
  - [오답 · 함정: 스키마 만능] 기존 스키마와 커스텀 프로퍼티가 맞는 경우가 있습니다.
- **B.** All three follow the decision order / 셋 다 결정 순서를 따른다 ✅
  - [정답] 기존 스키마에 있으면 그대로(1), 한 툴 전용이면 네임스페이스 커스텀 프로퍼티(2), 여러 소비자가 같은 의미로 읽으면 커스텀 스키마(3)를 고려합니다.
- **C.** Only (2); custom props suffice always / (2)만 맞다, 커스텀으로 늘 충분
  - [오답 · 함정: 커스텀 만능] 여러 소비자에게는 강제 규칙이 필요할 수 있습니다.
- **D.** None; USD cannot hold joint limits / 모두 틀렸다, USD는 조인트 한계를 못 담는다
  - [오답 · 함정: 기능 오해] UsdPhysics에 조인트 개념이 있습니다. 정답의 근거: 기존 → 커스텀 프로퍼티 → 커스텀 스키마 순서입니다.

<details><summary>종합 해설</summary>

정답: B. 기존 → 커스텀 프로퍼티 → 커스텀 스키마 순서입니다.  
  
왜 그런가요?  
먼저 UsdPhysics, UsdGeom 같은 기존 스키마에 이미 있는지 찾습니다. 한 툴만 쓰는 데이터는 네임스페이스를 붙인 커스텀 프로퍼티로 충분할 수 있습니다. 여러 소비자(시뮬레이터, 검증 툴, 리뷰 툴)가 같은 의미로 데이터를 읽어야 한다면 커스텀 스키마를 고려합니다.  
  
기억 팁: 표준 → 포스트잇 → 사내 양식.  
  
다시 볼 곳: 레슨 「확장 결정: 커스텀 프로퍼티 vs 커스텀 스키마」 3단계 '커스텀 스키마: 여러 소비자가 같은 의미로', 핵심 먼저: 3줄 요약

</details>

### Q-D3-177 · 3.5 · Advanced · 분석 · doc-verified

A team ships a codeless schema to a partner and reports success. The partner's tools ignore the new data. Which follow-up is required?

> 팀이 협력사에 코드리스 스키마를 보내고 성공이라고 보고했습니다. 협력사 툴은 새 데이터를 무시합니다. 어떤 후속 조치가 필요합니까?

- **A.** Install the plugin, add read logic / 플러그인 설치와 해석 로직 구현 ✅
  - [정답] 스키마를 만들어도 다른 앱이 자동으로 이해하지 않습니다. 각 소비자가 스키마 플러그인을 설치하고 해석 로직을 구현해야 합니다.
- **B.** Rewrite the schema in C++ only / 스키마를 C++로만 다시 작성
  - [오답 · 함정: 언어] C++ 여부가 아니라 소비자 쪽 준비가 문제입니다. 정답의 근거: 소비자마다 플러그인과 해석 로직이 필요합니다.
- **C.** Rename the data with physics: / 데이터 이름을 physics:로 바꿈
  - [오답 · 함정: 네임스페이스 도용] 표준 이름을 빌려도 의미가 생기지 않습니다.
- **D.** Nothing; schemas work everywhere / 없음, 스키마는 어디서나 동작
  - [오답 · 함정: 자동 이해] 자동으로 이해하지 않습니다. 정답의 근거: 소비자마다 플러그인과 해석 로직이 필요합니다.

<details><summary>종합 해설</summary>

정답: A. 소비자마다 플러그인과 해석 로직이 필요합니다.  
  
왜 그런가요?  
스키마를 만들었다고 해서 다른 애플리케이션이 자동으로 그 의미를 이해하지는 않습니다. 각 소비자가 스키마 플러그인을 설치하고 해석 로직을 구현해야 합니다. 스키마를 만들면 배포·버전 관리·문서화 등 유지보수 책임이 생깁니다.  
  
기억 팁: 양식은 받는 쪽도 읽을 줄 알아야.  
  
다시 볼 곳: 레슨 「확장 결정: 커스텀 프로퍼티 vs 커스텀 스키마」 4단계 '스키마에는 책임이 따른다'

</details>

### Q-D3-178 · 3.6 · Beginner · 기억 · doc-verified

Where in a multi-team pipeline do problems occur most often, according to the lesson?

> 레슨에 따르면 여러 팀 파이프라인에서 문제가 가장 많이 생기는 곳은 어디입니까?

- **A.** During the nightly file backup / 야간 파일 백업 도중
  - [오답 · 함정: 백업] 백업은 레슨의 초점이 아닙니다. 정답의 근거: 핸드오프에서 문제가 가장 많이 생깁니다.
- **B.** Inside a single artist's session / 한 아티스트의 작업 세션 안
  - [오답 · 함정: 개인 작업] 레슨이 지목한 곳은 팀 간 인계입니다. 정답의 근거: 핸드오프에서 문제가 가장 많이 생깁니다.
- **C.** At handoffs between teams / 팀 간 핸드오프 지점 ✅
  - [정답] 핸드오프는 한 팀의 결과물이 다음 팀으로 넘어가는 순간이며, 여기서 문제가 가장 많이 생깁니다.
- **D.** When opening the viewer's menu / 뷰어 메뉴를 열 때
  - [오답 · 함정: UI] UI와 관계없습니다. 정답의 근거: 핸드오프에서 문제가 가장 많이 생깁니다.

<details><summary>종합 해설</summary>

정답: C. 핸드오프에서 문제가 가장 많이 생깁니다.  
  
왜 그런가요?  
핸드오프(handoff)는 한 팀의 결과물이 다음 팀으로 넘어가는 순간입니다. 여기서 문제가 가장 많이 생깁니다.  
  
기억 팁: 바통 구간이 위험.  
  
다시 볼 곳: 레슨 「의존성과 핸드오프」 1단계 '핸드오프란'

</details>

### Q-D3-179 · 3.6 · Beginner · 기억 · doc-verified

A texture set and an MDL shader file belong to which kind of dependency?

> 텍스처 세트와 MDL 셰이더 파일은 어떤 종류의 의존성에 속합니까?

- **A.** Asset dependency / 에셋 의존성 ✅
  - [정답] 에셋 의존성은 텍스처, MDL/셰이더 파일 등입니다. 텍스처·셰이더 = 에셋 의존성입니다.
- **B.** Layer dependency / 레이어 의존성
  - [오답 · 함정: 레이어] 레이어 의존성은 서브레이어·레퍼런스·페이로드 파일입니다.
- **C.** Version dependency / 버전 의존성
  - [오답 · 함정: 버전] 버전 의존성은 기준 릴리스입니다. 정답의 근거: 텍스처·셰이더 = 에셋 의존성입니다.
- **D.** App assumption / 애플리케이션 가정
  - [오답 · 함정: 가정] 애플리케이션 가정은 단위·축·플러그인·렌더러입니다. 정답의 근거: 텍스처·셰이더 = 에셋 의존성입니다.

<details><summary>종합 해설</summary>

정답: A. 텍스처·셰이더 = 에셋 의존성입니다.  
  
왜 그런가요?  
의존성은 레이어, 에셋, 버전, 애플리케이션 가정의 네 종류입니다. 에셋 의존성은 텍스처, MDL/셰이더 파일 등입니다.  
  
기억 팁: 그림 재료 = 에셋.  
  
다시 볼 곳: 레슨 「의존성과 핸드오프」 2단계 '의존성의 네 종류', 핵심 먼저: 3줄 요약

</details>

### Q-D3-180 · 3.6 · Beginner · 기억 · doc-verified

metersPerUnit, upAxis, and the required renderer fall into which dependency category?

> metersPerUnit, upAxis, 필요한 렌더러는 어떤 의존성 범주에 속합니까?

- **A.** Asset dependencies / 에셋 의존성
  - [오답 · 함정: 에셋] 에셋 의존성은 텍스처·셰이더 파일입니다. 정답의 근거: 단위·축·렌더러 = 애플리케이션 가정입니다.
- **B.** Layer-file dependencies / 레이어 파일 의존성
  - [오답 · 함정: 레이어] 레이어 의존성은 연결된 파일입니다. 정답의 근거: 단위·축·렌더러 = 애플리케이션 가정입니다.
- **C.** Application assumptions / 애플리케이션 가정 ✅
  - [정답] 애플리케이션 가정은 단위(metersPerUnit), 축(upAxis), 필요한 스키마/플러그인, 렌더러입니다.
- **D.** Version dependencies / 버전 의존성
  - [오답 · 함정: 버전] 버전 의존성은 기준 릴리스입니다. 정답의 근거: 단위·축·렌더러 = 애플리케이션 가정입니다.

<details><summary>종합 해설</summary>

정답: C. 단위·축·렌더러 = 애플리케이션 가정입니다.  
  
왜 그런가요?  
애플리케이션 가정은 단위(metersPerUnit), 축(upAxis), 필요한 스키마/플러그인, 렌더러입니다.  
  
기억 팁: 환경 전제 = 가정.  
  
다시 볼 곳: 레슨 「의존성과 핸드오프」 2단계 '의존성의 네 종류'

</details>

### Q-D3-181 · 3.6 · Beginner · 기억 · doc-verified

A layout file that a shot pulls in through a reference is which kind of dependency?

> 샷이 레퍼런스로 불러오는 레이아웃 파일은 어떤 종류의 의존성입니까?

- **A.** Version dependency / 버전 의존성
  - [오답 · 함정: 버전] 기준 릴리스 정보입니다. 정답의 근거: 레퍼런스로 연결된 파일 = 레이어 의존성입니다.
- **B.** Asset dependency / 에셋 의존성
  - [오답 · 함정: 에셋] 에셋 의존성은 텍스처·셰이더 같은 비레이어 파일입니다. 정답의 근거: 레퍼런스로 연결된 파일 = 레이어 의존성입니다.
- **C.** App assumption / 애플리케이션 가정
  - [오답 · 함정: 가정] 단위·축·플러그인 같은 환경 전제입니다. 정답의 근거: 레퍼런스로 연결된 파일 = 레이어 의존성입니다.
- **D.** Layer dependency / 레이어 의존성 ✅
  - [정답] 레이어 의존성은 서브레이어, 레퍼런스, 페이로드로 연결된 파일입니다. 레퍼런스로 연결된 파일 = 레이어 의존성입니다.

<details><summary>종합 해설</summary>

정답: D. 레퍼런스로 연결된 파일 = 레이어 의존성입니다.  
  
왜 그런가요?  
레이어 의존성은 서브레이어, 레퍼런스, 페이로드로 연결된 파일입니다. 의존성은 레이어, 에셋, 버전, 애플리케이션 가정의 네 종류입니다.  
  
기억 팁: 합성으로 묶인 파일 = 레이어.  
  
다시 볼 곳: 레슨 「의존성과 핸드오프」 2단계 '의존성의 네 종류', 핵심 먼저: 3줄 요약

</details>

### Q-D3-182 · 3.6 · Beginner · 이해 · doc-verified

Before sending a lighting rig downstream, a TD drafts the handoff note. Which three items must it spell out?

> 조명 리그를 다음 팀에 보내기 전에 TD가 핸드오프 메모를 씁니다. 반드시 밝혀야 할 세 가지는 무엇입니까?

- **A.** What's passed, guaranteed, checked / 넘기는 것·보장·검사 ✅
  - [정답] 좋은 핸드오프에는 무엇을 넘기는지, 무엇을 보장하는지, 어떤 검사를 통과했는지가 명시되어야 합니다.
- **B.** Only the file name and its size on disk / 파일 이름과 크기만
  - [오답 · 함정: 최소 정보] 보장 범위와 검사 결과가 빠집니다. 정답의 근거: 무엇·보장·검사를 적습니다.
- **C.** The sender's working hours / 보내는 사람의 근무 시간
  - [오답 · 함정: 무관] 핸드오프 내용과 관계없습니다. 정답의 근거: 무엇·보장·검사를 적습니다.
- **D.** A list of rejected ideas / 채택되지 않은 아이디어 목록
  - [오답 · 함정: 무관] 인계에 필요한 정보가 아닙니다. 정답의 근거: 무엇·보장·검사를 적습니다.

<details><summary>종합 해설</summary>

정답: A. 무엇·보장·검사를 적습니다.  
  
왜 그런가요?  
좋은 핸드오프에는 '무엇을 넘기는지, 무엇을 보장하는지, 어떤 검사를 통과했는지'가 명시되어야 합니다.  
  
기억 팁: 바통과 함께 확인서.  
  
다시 볼 곳: 레슨 「의존성과 핸드오프」 1단계 '핸드오프란'

</details>

### Q-D3-183 · 3.6 · Beginner · 기억 · doc-verified

A shot lead says 'we'll pin the robot to v1.3'. What does that mean?

> 샷 리드가 '로봇을 v1.3에 pin하겠다'고 합니다. 무슨 뜻입니까?

- **A.** Stay on v1.3 until moving / 의도적으로 옮기기 전까지 v1.3 사용 ✅
  - [정답] pin a version은 특정 버전에 고정한다는 뜻입니다. 준비되지 않은 샷이 갑자기 깨지지 않게 합니다.
- **B.** Delete every version except v1.3 / v1.3 외 모든 버전 삭제
  - [오답 · 함정: 삭제] 다른 버전을 지우는 것이 아닙니다. 정답의 근거: pin = 특정 버전에 고정입니다.
- **C.** Always follow the newest release / 항상 최신 릴리스를 따라감
  - [오답 · 함정: 반대] 그것은 유동 참조입니다. 정답의 근거: pin = 특정 버전에 고정입니다.
- **D.** Mark v1.3 as broken in tracking / 추적 시스템에 v1.3을 고장으로 표시
  - [오답 · 함정: 표시] 고정은 고장 표시가 아닙니다. 정답의 근거: pin = 특정 버전에 고정입니다.

<details><summary>종합 해설</summary>

정답: A. pin = 특정 버전에 고정입니다.  
  
왜 그런가요?  
pin a version은 특정 버전에 고정하다라는 뜻입니다. 각 샷은 사용하는 버전을 고정(pin)해 두어, 준비되지 않은 샷이 갑자기 깨지지 않게 합니다.  
  
기억 팁: 핀으로 꽂아 둔다.  
  
다시 볼 곳: 레슨 「의존성과 핸드오프」 4단계 '상위 에셋이 바뀔 때의 핸드오프 절차', 시험 영어

</details>

### Q-D3-184 · 3.6 · Beginner · 이해 · doc-verified

In the relay-race analogy, what must the two runners agree on beforehand?

> 이어달리기 비유에서 두 주자가 미리 맞춰야 하는 것은 무엇입니까?

- **A.** Who has the faster shoes / 누구 신발이 더 빠른지
  - [오답 · 함정: 장비] 비유의 요점이 아닙니다. 정답의 근거: 인계 방식은 미리 합의합니다.
- **B.** When and which hand to pass / 언제, 어느 손으로 넘길지 ✅
  - [정답] 주는 사람과 받는 사람이 '언제, 어느 손으로' 넘길지 미리 맞춰야 합니다. 핸드오프도 같습니다.
- **C.** Which runner gets the medal / 누가 메달을 받을지
  - [오답 · 함정: 보상] 인계 방식과 관계없습니다. 정답의 근거: 인계 방식은 미리 합의합니다.
- **D.** How loud to cheer at the end / 결승에서 얼마나 크게 응원할지
  - [오답 · 함정: 무관] 인계와 관계없습니다. 정답의 근거: 인계 방식은 미리 합의합니다.

<details><summary>종합 해설</summary>

정답: B. 인계 방식은 미리 합의합니다.  
  
왜 그런가요?  
이어달리기는 바통을 넘기는 구간에서 가장 자주 실수가 납니다. 주는 사람과 받는 사람이 '언제, 어느 손으로' 넘길지 미리 맞춰야 합니다.  
  
기억 팁: 바통 넘기는 손 맞추기.  
  
다시 볼 곳: 레슨 「의존성과 핸드오프」 쉬운 비유: 이어달리기 바통

</details>

### Q-D3-185 · 3.6 · Beginner · 기억 · doc-verified

A status report flags an 'upstream change'. What does that refer to?

> 상태 보고서에 'upstream change'가 표시되었습니다. 무엇을 가리킵니까?

- **A.** A change made by the final client / 최종 고객이 만든 변경
  - [오답 · 함정: 방향 혼동] 고객은 하위(끝) 단계입니다. 정답의 근거: upstream = 앞 단계입니다.
- **B.** A file uploaded to the cloud / 클라우드에 올린 파일
  - [오답 · 함정: 일상 의미] 업로드를 뜻하지 않습니다. 정답의 근거: upstream = 앞 단계입니다.
- **C.** A change in an earlier-stage asset / 앞 단계 에셋의 변경 ✅
  - [정답] upstream change는 상위(앞 단계) 에셋의 변경입니다. 하위 작업의 검사를 다시 해야 할 수 있습니다.
- **D.** A newer version of the OS / 운영체제의 새 버전
  - [오답 · 함정: 무관] 운영체제 업데이트가 아닙니다. 정답의 근거: upstream = 앞 단계입니다.

<details><summary>종합 해설</summary>

정답: C. upstream = 앞 단계입니다.  
  
왜 그런가요?  
upstream change는 상위(앞 단계) 에셋의 변경입니다. 상위 에셋이 바뀌었는데 하위 승인이 그대로 유효하다고 착각하는 것이 가장 흔한 함정입니다.  
  
기억 팁: 물줄기 위쪽의 변화.  
  
다시 볼 곳: 레슨 「의존성과 핸드오프」 3단계 '가장 흔한 함정: 예전 승인이 그대로 유효하다는 착각', 시험 영어

</details>

### Q-D3-186 · 3.6 · Intermediate · 분석 · doc-verified

The robot mesh's topology changed in v1.4. The rigging team says 'our v1.3 approval still covers it'. What is wrong?

> 로봇 메시 토폴로지가 v1.4에서 바뀌었습니다. 리깅팀은 'v1.3 승인이 여전히 유효하다'고 합니다. 무엇이 잘못입니까?

- **A.** Only the render team must recheck / 렌더팀만 다시 검사하면 됨
  - [오답 · 함정: 범위 축소] 영향받는 모든 검사를 다시 해야 합니다. 정답의 근거: 입력이 바뀌면 영향받는 검사를 다시 합니다.
- **B.** Topology changes never affect rigs / 토폴로지 변경은 리그에 영향 없음
  - [오답 · 함정: 영향 부정] 스키닝은 정점 구조에 의존합니다. 정답의 근거: 입력이 바뀌면 영향받는 검사를 다시 합니다.
- **C.** Approvals expire only after a year / 승인은 1년 뒤에만 만료됨
  - [오답 · 함정: 기간] 기간이 아니라 입력 변경이 기준입니다. 정답의 근거: 입력이 바뀌면 영향받는 검사를 다시 합니다.
- **D.** Old approvals don't carry over / 예전 승인은 이어지지 않음 ✅
  - [정답] 토폴로지가 바뀌면 UV, 스키닝, 충돌체, 센서 마운트 검사가 다시 필요할 수 있습니다. 예전 승인이 그대로 유효하다는 착각이 가장 흔한 함정입니다.

<details><summary>종합 해설</summary>

정답: D. 입력이 바뀌면 영향받는 검사를 다시 합니다.  
  
왜 그런가요?  
상위 에셋이 바뀌었는데 하위 승인이 그대로 유효하다고 착각하는 것이 가장 흔한 함정입니다. 로봇 메시의 토폴로지(정점 구조)가 바뀌면, 그 메시에 맞춰 작성된 UV, 스키닝, 충돌체, 센서 마운트 오프셋 검사가 다시 필요할 수 있습니다.  
  
기억 팁: 바통이 바뀌면 다시 연습.  
  
다시 볼 곳: 레슨 「의존성과 핸드오프」 3단계 '가장 흔한 함정: 예전 승인이 그대로 유효하다는 착각'

</details>

### Q-D3-187 · 3.6 · Intermediate · 적용 · doc-verified

The asset team will rename materials in robot v1.4. Which plan follows the lesson's three steps?

> 에셋팀이 robot v1.4에서 재질 이름을 바꿀 예정입니다. 레슨의 세 단계를 따르는 계획은 무엇입니까?

- **A.** Swap all shots to v1.4 quietly tonight / 오늘 밤 모든 샷을 몰래 v1.4로 교체
  - [오답 · 함정: 몰래 교체] 몰래 한꺼번에 바꾸는 것은 피해야 할 방법입니다. 정답의 근거: 공지 → 고정 → 이동 시 재검사입니다.
- **B.** Announce, pin shots, recheck on move / 공지, 샷 버전 고정, 이동 시 재검사 ✅
  - [정답] 바뀌는 내용을 미리 공지하고, 각 샷은 버전을 고정하며, v1.4로 옮길 때 영향받는 검사를 다시 실행합니다.
- **C.** Ban material renames for good / 재질 이름 변경을 영구 금지
  - [오답 · 함정: 영구 금지] 이름 변경을 영원히 금지하는 것도 좋은 방법이 아닙니다.
- **D.** Keep v1.3 approvals for v1.4 too / v1.3 승인을 v1.4에도 그대로 적용
  - [오답 · 함정: 승인 착각] 입력이 바뀌면 검사를 다시 해야 합니다. 정답의 근거: 공지 → 고정 → 이동 시 재검사입니다.

<details><summary>종합 해설</summary>

정답: B. 공지 → 고정 → 이동 시 재검사입니다.  
  
왜 그런가요?  
에셋팀이 v1.3에서 v1.4로 올리며 재질 이름을 바꿨다면 세 가지를 지킵니다. ① 바뀌는 내용을 미리 공지합니다. ② 각 샷은 사용하는 버전을 고정(pin)해 두어, 준비되지 않은 샷이 갑자기 깨지지 않게 합니다. ③ 샷을 v1.4로 옮길 때 그 변경에 영향을 받는 검사(재질 바인딩, 렌더 확인 등)를 다시 실행합니다.  
  
기억 팁: 알리고, 꽂고, 옮길 때 다시 본다.  
  
다시 볼 곳: 레슨 「의존성과 핸드오프」 4단계 '상위 에셋이 바뀔 때의 핸드오프 절차'

</details>

### Q-D3-188 · 3.6 · Intermediate · 분석 · doc-verified

A handoff package includes all layers but the receiving team's renders are missing textures. Which dependency type was overlooked?

> 핸드오프 패키지에 레이어는 모두 들어 있지만 받은 팀 렌더에 텍스처가 빠졌습니다. 어떤 의존성 종류를 놓쳤습니까?

- **A.** Layer dependencies / 레이어 의존성
  - [오답 · 함정: 레이어] 레이어는 모두 들어 있었습니다. 정답의 근거: 텍스처는 에셋 의존성으로 따로 챙깁니다.
- **B.** Asset dependencies / 에셋 의존성 ✅
  - [정답] 텍스처·셰이더 같은 에셋 의존성은 레이어가 아니라 따로 챙겨야 합니다. 비레이어 의존성을 빠뜨리는 것은 흔한 실수입니다.
- **C.** Version dependencies / 버전 의존성
  - [오답 · 함정: 버전] 증상은 버전이 아니라 텍스처 누락입니다. 정답의 근거: 텍스처는 에셋 의존성으로 따로 챙깁니다.
- **D.** Stage population mask / 스테이지 population mask
  - [오답 · 함정: 무관] 의존성 종류가 아닙니다. 정답의 근거: 텍스처는 에셋 의존성으로 따로 챙깁니다.

<details><summary>종합 해설</summary>

정답: B. 텍스처는 에셋 의존성으로 따로 챙깁니다.  
  
왜 그런가요?  
레이어 의존성은 서브레이어, 레퍼런스, 페이로드로 연결된 파일입니다. 에셋 의존성은 텍스처, MDL/셰이더 파일 등입니다.  
  
기억 팁: 레이어만 챙기면 물감이 빠진다.  
  
다시 볼 곳: 레슨 「의존성과 핸드오프」 2단계 '의존성의 네 종류'

</details>

### Q-D3-189 · 3.6 · Intermediate · 적용 · doc-verified

A sim team receives a robot that loads fine but falls through the floor because their simulator needs a physics plugin the sender assumed. Which dependency was not communicated?

> 시뮬레이션팀이 받은 로봇은 잘 열리지만, 보낸 쪽이 전제한 물리 플러그인이 없어 바닥을 뚫고 떨어집니다. 어떤 의존성이 전달되지 않았습니까?

- **A.** An application assumption / 애플리케이션 가정 ✅
  - [정답] 필요한 스키마/플러그인은 애플리케이션 가정에 속하며, 핸드오프 때 명시해야 합니다.
- **B.** A layer file dependency / 레이어 파일 의존성
  - [오답 · 함정: 레이어] 파일은 잘 열렸으므로 레이어 문제가 아닙니다. 정답의 근거: 필요한 플러그인 = 애플리케이션 가정입니다.
- **C.** An asset dependency / 에셋 의존성
  - [오답 · 함정: 에셋] 텍스처·셰이더 누락 증상이 아닙니다. 정답의 근거: 필요한 플러그인 = 애플리케이션 가정입니다.
- **D.** A naming convention / 명명 규칙 위반
  - [오답 · 함정: 이름] 의존성 종류가 아닙니다. 정답의 근거: 필요한 플러그인 = 애플리케이션 가정입니다.

<details><summary>종합 해설</summary>

정답: A. 필요한 플러그인 = 애플리케이션 가정입니다.  
  
왜 그런가요?  
애플리케이션 가정은 단위(metersPerUnit), 축(upAxis), 필요한 스키마/플러그인, 렌더러입니다.  
  
기억 팁: 환경 전제도 바통에 적는다.  
  
다시 볼 곳: 레슨 「의존성과 핸드오프」 2단계 '의존성의 네 종류'

</details>

### Q-D3-190 · 3.6 · Intermediate · 분석 · doc-verified

Two teams worked in parallel on v1.3. Now v1.4 lands. One says 'we worked in parallel, so our approval applies to v1.4'. Why is that wrong?

> 두 팀이 v1.3 기준으로 병렬 작업했습니다. 이제 v1.4가 나왔습니다. 한 팀이 '병렬로 했으니 승인이 v1.4에도 적용된다'고 합니다. 왜 틀렸습니까?

- **A.** Parallel work isn't a new approval / 병렬 작업은 새 승인이 아님 ✅
  - [정답] 병렬 작업을 했다고 해서 예전 승인이 새 입력에도 적용되는 것이 아닙니다.
- **B.** Parallel work is forbidden in USD / USD에서 병렬 작업은 금지
  - [오답 · 함정: 금지 오해] 병렬 작업 자체는 USD의 장점입니다. 정답의 근거: 새 입력에는 새 검사가 필요합니다.
- **C.** v1.4 automatically re-approves itself / v1.4는 스스로 재승인된다
  - [오답 · 함정: 자동 승인] 자동 재승인은 없습니다. 정답의 근거: 새 입력에는 새 검사가 필요합니다.
- **D.** Approvals belong to people, not files / 승인은 파일이 아니라 사람에 속함
  - [오답 · 함정: 논점 이탈] 핵심은 입력이 바뀌었다는 점입니다. 정답의 근거: 새 입력에는 새 검사가 필요합니다.

<details><summary>종합 해설</summary>

정답: A. 새 입력에는 새 검사가 필요합니다.  
  
왜 그런가요?  
병렬 작업을 했다고 해서 예전 승인이 새 입력에도 적용되는 것이 아닙니다. 입력이 바뀌면 관련 검사를 다시 실행하는 것이 원칙입니다.  
  
기억 팁: 옛 확인서는 옛 바통용.  
  
다시 볼 곳: 레슨 「의존성과 핸드오프」 3단계 '가장 흔한 함정: 예전 승인이 그대로 유효하다는 착각', 5단계 '피해야 할 방법'

</details>

### Q-D3-191 · 3.6 · Intermediate · 적용 · doc-verified

A shot is mid-delivery and not ready for robot v1.4. How does the lesson keep it from breaking when v1.4 is published?

> 한 샷이 납품 직전이라 robot v1.4를 받을 준비가 안 됐습니다. v1.4가 나와도 깨지지 않게 하는 레슨의 방법은 무엇입니까?

- **A.** Copy v1.3 into the shot file / v1.3을 샷 파일에 복사해 넣음
  - [오답 · 함정: 사본] 사본은 추적과 갱신을 어렵게 합니다. 정답의 근거: 준비 안 된 샷은 버전을 고정합니다.
- **B.** Point the shot at robot/latest / 샷이 robot/latest를 가리키게 함
  - [오답 · 함정: 유동] latest는 v1.4를 바로 따라갑니다. 정답의 근거: 준비 안 된 샷은 버전을 고정합니다.
- **C.** Block the asset team from publishing / 에셋팀의 퍼블리시를 막음
  - [오답 · 함정: 차단] 상위 작업을 막는 것은 방법이 아닙니다. 정답의 근거: 준비 안 된 샷은 버전을 고정합니다.
- **D.** Pin the shot to the version it uses / 샷을 사용 중인 버전에 고정 ✅
  - [정답] 각 샷은 사용하는 버전을 고정(pin)해 두어, 준비되지 않은 샷이 갑자기 깨지지 않게 합니다.

<details><summary>종합 해설</summary>

정답: D. 준비 안 된 샷은 버전을 고정합니다.  
  
왜 그런가요?  
② 각 샷은 사용하는 버전을 고정(pin)해 두어, 준비되지 않은 샷이 갑자기 깨지지 않게 합니다. pin a version은 특정 버전에 고정하다라는 뜻입니다.  
  
기억 팁: 핀으로 꽂아 흔들리지 않게.  
  
다시 볼 곳: 레슨 「의존성과 핸드오프」 4단계 '상위 에셋이 바뀔 때의 핸드오프 절차', 시험 영어

</details>

### Q-D3-192 · 3.6 · Intermediate · 분석 · doc-verified

After repeated breakages, a lead proposes 'no asset may ever be renamed again'. How does the lesson judge this?

> 반복되는 문제 끝에 리드가 '앞으로 어떤 에셋도 이름을 바꿀 수 없다'고 제안합니다. 레슨은 이를 어떻게 평가합니까?

- **A.** The best fix; renames cause all issues / 최선의 해결, 이름 변경이 모든 원인
  - [오답 · 함정: 영구 금지] 금지는 필요한 변경까지 막습니다. 정답의 근거: 금지 대신 재검사가 원칙입니다.
- **B.** Not a good approach; re-run checks / 좋은 방법 아님, 검사를 다시 실행 ✅
  - [정답] 이름 변경을 영원히 금지하는 것은 좋은 방법이 아닙니다. 입력이 바뀌면 관련 검사를 다시 실행하는 것이 원칙입니다.
- **C.** Fine, if shots also use latest / 샷이 latest를 쓰면 괜찮다
  - [오답 · 함정: 유동] latest는 갑작스러운 변경을 부릅니다. 정답의 근거: 금지 대신 재검사가 원칙입니다.
- **D.** Fine, if done quietly at night / 밤에 조용히 하면 괜찮다
  - [오답 · 함정: 몰래 변경] 몰래 바꾸는 것도 피해야 할 방법입니다. 정답의 근거: 금지 대신 재검사가 원칙입니다.

<details><summary>종합 해설</summary>

정답: B. 금지 대신 재검사가 원칙입니다.  
  
왜 그런가요?  
모든 샷을 몰래 한꺼번에 바꾸거나, 이름 변경을 영원히 금지하는 것은 좋은 방법이 아닙니다. 입력이 바뀌면 관련 검사를 다시 실행하는 것이 원칙입니다.  
  
기억 팁: 바통 교체 금지 대신 다시 연습.  
  
다시 볼 곳: 레슨 「의존성과 핸드오프」 5단계 '피해야 할 방법'

</details>

### Q-D3-193 · 3.6 · Intermediate · 적용 · doc-verified

A layout team built its scene on gripper v2.1.0 while v2.2.0 already exists. Which dependency must the handoff record?

> 레이아웃팀이 gripper v2.1.0을 기준으로 씬을 만들었고 이미 v2.2.0이 나와 있습니다. 핸드오프에 어떤 의존성을 기록해야 합니까?

- **A.** The newest release (v2.2.0) / 가장 최신 릴리스(v2.2.0)
  - [오답 · 함정: 최신] 실제로 기준이 된 버전을 적어야 합니다. 정답의 근거: 기준 릴리스 = 버전 의존성입니다.
- **B.** Only the layer file names / 레이어 파일 이름만
  - [오답 · 함정: 레이어] 어느 릴리스 기준인지가 빠집니다. 정답의 근거: 기준 릴리스 = 버전 의존성입니다.
- **C.** Version dependency (v2.1.0) / 버전 의존성(v2.1.0) ✅
  - [정답] 버전 의존성은 어떤 릴리스의 에셋을 기준으로 작업했는가입니다. 받는 쪽이 같은 기준을 알아야 합니다.
- **D.** The renderer's version only / 렌더러 버전만
  - [오답 · 함정: 가정] 렌더러는 애플리케이션 가정입니다. 정답의 근거: 기준 릴리스 = 버전 의존성입니다.

<details><summary>종합 해설</summary>

정답: C. 기준 릴리스 = 버전 의존성입니다.  
  
왜 그런가요?  
버전 의존성은 어떤 릴리스의 에셋을 기준으로 작업했는가입니다. 의존성은 레이어, 에셋, 버전, 애플리케이션 가정의 네 종류입니다.  
  
기억 팁: 어느 바통으로 뛰었나.  
  
다시 볼 곳: 레슨 「의존성과 핸드오프」 2단계 '의존성의 네 종류', 핵심 먼저: 3줄 요약

</details>

### Q-D3-194 · 3.6 · Advanced · 분석 · 심화 · code-verified

A UV set was authored for a 4-point shell; upstream then republishes the shell with 6 points. A sanity check compares counts. What does this code print?

> 4개 점 셸에 맞춰 UV 세트를 작성했는데, 상위가 셸을 6개 점으로 다시 퍼블리시합니다. 개수를 비교하는 점검 코드는 무엇을 출력합니까?

```python
from pxr import Usd, UsdGeom, Gf, Sdf
plant = Usd.Stage.CreateInMemory()
shell = UsdGeom.Mesh.Define(plant, "/Robot/Shell")
shell.GetPointsAttr().Set([Gf.Vec3f(0, 0, 0)] * 4)
uv = UsdGeom.PrimvarsAPI(shell).CreatePrimvar("st", Sdf.ValueTypeNames.TexCoord2fArray, UsdGeom.Tokens.vertex)
uv.Set([Gf.Vec2f(0, 0)] * 4)
def matches(): return len(shell.GetPointsAttr().Get()) == len(uv.Get())
before = matches()
shell.GetPointsAttr().Set([Gf.Vec3f(0, 0, 0)] * 6)
print(before, matches(), len(shell.GetPointsAttr().Get()), len(uv.Get()))
```

- **A.** True True 6 4
  - [오답 · 함정: 검사 착각] 개수가 다르므로 점검은 False입니다. 정답의 근거: 토폴로지 변경은 하위 데이터를 무효로 만들 수 있습니다.
- **B.** True True 6 6
  - [오답 · 함정: 자동 갱신] UV는 상위 변경에 맞춰 자동으로 늘어나지 않습니다.
- **C.** True False 6 4 ✅
  - [정답] 변경 전에는 점 4개와 UV 4개가 맞았지만, 토폴로지가 6개 점으로 바뀌자 기존 UV 4개는 더 이상 맞지 않습니다.
- **D.** False False 6 4
  - [오답 · 함정: 처음부터 불일치] 변경 전에는 개수가 맞았습니다. 정답의 근거: 토폴로지 변경은 하위 데이터를 무효로 만들 수 있습니다.

<details><summary>종합 해설</summary>

정답: C. 토폴로지 변경은 하위 데이터를 무효로 만들 수 있습니다.  
  
왜 그런가요?  
로봇 메시의 토폴로지(정점 구조)가 바뀌면, 그 메시에 맞춰 작성된 UV, 스키닝, 충돌체, 센서 마운트 오프셋 검사가 다시 필요할 수 있습니다.  
  
기억 팁: 옷은 체형이 바뀌면 다시 맞춘다.  
  
다시 볼 곳: 레슨 「의존성과 핸드오프」 3단계 '가장 흔한 함정: 예전 승인이 그대로 유효하다는 착각'

</details>

### Q-D3-195 · 3.6 · Advanced · 분석 · 심화 · code-verified

A receiving team compares the unit and axis assumptions of a vendor stage and its own stage. What does this code print?

> 받는 팀이 벤더 스테이지와 자기 스테이지의 단위·축 가정을 비교합니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, UsdGeom
vendor = Usd.Stage.CreateInMemory()
UsdGeom.SetStageMetersPerUnit(vendor, 0.001); UsdGeom.SetStageUpAxis(vendor, UsdGeom.Tokens.y)
ours = Usd.Stage.CreateInMemory()
UsdGeom.SetStageMetersPerUnit(ours, 1.0); UsdGeom.SetStageUpAxis(ours, UsdGeom.Tokens.z)
print(UsdGeom.GetStageMetersPerUnit(vendor), UsdGeom.GetStageUpAxis(vendor), UsdGeom.GetStageMetersPerUnit(ours), UsdGeom.GetStageUpAxis(ours))
```

- **A.** 0.01 Y 1.0 Z
  - [오답 · 함정: 폴백 혼동] 벤더는 0.001을 명시했으므로 폴백 0.01이 아닙니다.
- **B.** 1.0 Z 1.0 Z
  - [오답 · 함정: 자동 통일] USD는 단위와 축을 자동으로 맞추지 않습니다. 정답의 근거: 단위·축은 애플리케이션 가정으로 확인합니다.
- **C.** 0.001 Z 1.0 Y
  - [오답 · 함정: 축 뒤바뀜] 각 스테이지는 작성한 축을 그대로 가집니다. 정답의 근거: 단위·축은 애플리케이션 가정으로 확인합니다.
- **D.** 0.001 Y 1.0 Z ✅
  - [정답] 벤더는 밀리미터·Y-up, 받는 쪽은 미터·Z-up입니다. 이런 애플리케이션 가정 차이는 핸드오프에서 명시하고 확인해야 합니다.

<details><summary>종합 해설</summary>

정답: D. 단위·축은 애플리케이션 가정으로 확인합니다.  
  
왜 그런가요?  
애플리케이션 가정은 단위(metersPerUnit), 축(upAxis), 필요한 스키마/플러그인, 렌더러입니다.  
  
기억 팁: 자와 방향이 다르면 먼저 맞춘다.  
  
다시 볼 곳: 레슨 「의존성과 핸드오프」 2단계 '의존성의 네 종류'

</details>

### Q-D3-196 · 3.6 · Advanced · 분석 · doc-verified

A handoff note reads: 'robot.usd attached, looks good'. List what the lesson says is missing.

> 핸드오프 메모에 'robot.usd 첨부, 괜찮아 보임'이라고만 적혀 있습니다. 레슨에 따르면 무엇이 빠졌습니까?

- **A.** A larger preview image / 더 큰 미리보기 이미지
  - [오답 · 함정: 이미지] 이미지로는 의존성과 검사를 알 수 없습니다. 정답의 근거: 무엇·보장·검사·의존성을 명시합니다.
- **B.** Nothing; the file is attached already / 없음, 파일이 첨부됨
  - [오답 · 함정: 파일만] 파일만으로는 보장과 검사 정보가 없습니다. 정답의 근거: 무엇·보장·검사·의존성을 명시합니다.
- **C.** Only the sender's signature / 보낸 사람 서명만
  - [오답 · 함정: 서명] 서명보다 내용 정보가 필요합니다. 정답의 근거: 무엇·보장·검사·의존성을 명시합니다.
- **D.** Guarantees, checks, dependencies / 보장·검사·의존성 ✅
  - [정답] 좋은 핸드오프에는 무엇을 넘기는지, 무엇을 보장하는지, 어떤 검사를 통과했는지가 명시되어야 하며, 레이어·에셋·버전·애플리케이션 가정을 함께 전달합니다.

<details><summary>종합 해설</summary>

정답: D. 무엇·보장·검사·의존성을 명시합니다.  
  
왜 그런가요?  
좋은 핸드오프에는 '무엇을 넘기는지, 무엇을 보장하는지, 어떤 검사를 통과했는지'가 명시되어야 합니다. 의존성은 레이어, 에셋, 버전, 애플리케이션 가정의 네 종류입니다.  
  
기억 팁: 바통 + 확인서 + 재료 목록.  
  
다시 볼 곳: 레슨 「의존성과 핸드오프」 1단계 '핸드오프란', 핵심 먼저: 3줄 요약

</details>

### Q-D3-197 · 3.6 · Advanced · 분석 · doc-verified

v1.4 changed the robot's mesh topology and material names. Shots are pinned to v1.3. Shot 12 is moving to v1.4 today. Which checks should run?

> v1.4에서 로봇 메시 토폴로지와 재질 이름이 바뀌었습니다. 샷들은 v1.3에 고정되어 있고 오늘 샷 12만 v1.4로 옮깁니다. 어떤 검사를 실행해야 합니까?

- **A.** None; v1.3 approvals transfer / 없음, v1.3 승인이 이어짐
  - [오답 · 함정: 승인 착각] 입력이 바뀌면 검사를 다시 해야 합니다. 정답의 근거: 옮기는 샷에서 영향받는 검사만 다시 실행합니다.
- **B.** Every shot now, even pinned ones / 고정된 샷까지 지금 모든 샷
  - [오답 · 함정: 과잉] 고정된 샷은 옮길 때 검사하면 됩니다. 정답의 근거: 옮기는 샷에서 영향받는 검사만 다시 실행합니다.
- **C.** Shot 12's affected checks / 샷 12의 영향받는 검사 ✅
  - [정답] 샷을 v1.4로 옮길 때 그 변경에 영향받는 검사(재질 바인딩, 렌더 확인, 토폴로지에 기대는 UV·충돌체 등)를 다시 실행합니다. 고정된 다른 샷은 옮길 때 검사합니다.
- **D.** Only a file-size comparison / 파일 크기 비교만
  - [오답 · 함정: 엉뚱한 검사] 크기 비교로는 바인딩과 토폴로지 영향을 알 수 없습니다.

<details><summary>종합 해설</summary>

정답: C. 옮기는 샷에서 영향받는 검사만 다시 실행합니다.  
  
왜 그런가요?  
③ 샷을 v1.4로 옮길 때 그 변경에 영향을 받는 검사(재질 바인딩, 렌더 확인 등)를 다시 실행합니다. 로봇 메시의 토폴로지(정점 구조)가 바뀌면, 그 메시에 맞춰 작성된 UV, 스키닝, 충돌체, 센서 마운트 오프셋 검사가 다시 필요할 수 있습니다.  
  
기억 팁: 옮기는 샷만, 영향받는 것만.  
  
다시 볼 곳: 레슨 「의존성과 핸드오프」 3단계 '가장 흔한 함정: 예전 승인이 그대로 유효하다는 착각', 4단계 '상위 에셋이 바뀔 때의 핸드오프 절차'

</details>

### Q-D3-198 · 3.7 · Beginner · 이해 · doc-verified

Why does the lesson describe an asset guideline as a 'contract'?

> 레슨이 에셋 가이드라인을 '계약'이라고 설명하는 이유는 무엇입니까?

- **A.** It must be signed by a lawyer / 변호사가 서명해야 해서
  - [오답 · 함정: 법률 오해] 법적 문서라는 뜻이 아닙니다. 정답의 근거: 가이드라인 = 제작자와 사용자 간 계약입니다.
- **B.** It binds the makers and the users / 만드는 쪽과 쓰는 쪽의 약속이라서 ✅
  - [정답] 가이드라인은 만드는 쪽과 쓰는 쪽 사이의 계약서로, 단위·축, 공개 구조, 의존성 등 지켜야 할 항목을 적습니다.
- **C.** It sets the price of each asset / 에셋 가격을 정해서
  - [오답 · 함정: 가격] 가격 계약이 아닙니다. 정답의 근거: 가이드라인 = 제작자와 사용자 간 계약입니다.
- **D.** It is stored inside every USD file / 모든 USD 파일 안에 저장돼서
  - [오답 · 함정: 저장 위치] 파일 안에 저장된다는 뜻이 아닙니다. 정답의 근거: 가이드라인 = 제작자와 사용자 간 계약입니다.

<details><summary>종합 해설</summary>

정답: B. 가이드라인 = 제작자와 사용자 간 계약입니다.  
  
왜 그런가요?  
가이드라인에는 단위·축, 공개 구조, 스키마, 의존성, 배리언트, 릴리스 식별, 허용 오차를 적습니다. 계약은 usdchecker 같은 자동 검사와 '깨끗한 환경'에서 열어 보기로 검증되어야 의미가 있습니다.  
  
기억 팁: 납품 규격서.  
  
다시 볼 곳: 레슨 「계약으로서의 에셋 가이드라인」 핵심 먼저: 3줄 요약

</details>

### Q-D3-199 · 3.7 · Beginner · 기억 · doc-verified

If a layer does not author metersPerUnit or upAxis, which fallback values apply?

> 레이어가 metersPerUnit이나 upAxis를 작성하지 않으면 어떤 폴백 값이 적용됩니까?

- **A.** 1.0 and Z / 1.0과 Z
  - [오답 · 함정: 직관] 미터·Z-up은 폴백이 아닙니다. 정답의 근거: 폴백은 0.01(센티미터)과 Y입니다.
- **B.** 0.01 and Y / 0.01과 Y ✅
  - [정답] metersPerUnit, upAxis를 작성하지 않으면 각각 0.01, Y가 폴백입니다. 그래서 가이드라인에서 명시하게 합니다.
- **C.** 1.0 and Y / 1.0과 Y
  - [오답 · 함정: 단위 착각] metersPerUnit 폴백은 0.01입니다. 정답의 근거: 폴백은 0.01(센티미터)과 Y입니다.
- **D.** 0.01 and Z / 0.01과 Z
  - [오답 · 함정: 축 착각] upAxis 폴백은 Y입니다. 정답의 근거: 폴백은 0.01(센티미터)과 Y입니다.

<details><summary>종합 해설</summary>

정답: B. 폴백은 0.01(센티미터)과 Y입니다.  
  
왜 그런가요?  
단위와 축은 metersPerUnit, upAxis를 명시합니다(작성하지 않으면 각각 0.01, Y가 폴백).  
  
기억 팁: 안 적으면 cm·Y-up.  
  
다시 볼 곳: 레슨 「계약으로서의 에셋 가이드라인」 1단계 '계약 항목 1: 단위·축과 공개 구조'

</details>

### Q-D3-200 · 3.7 · Beginner · 기억 · doc-verified

During an intake review, one checklist row reads 'defaultPrim set, root kind = component, paths stable, names follow rules'. Which contract section is that row checking?

> 접수 검토 중 체크리스트 한 줄에 'defaultPrim 설정, 루트 kind = component, 경로 안정, 이름 규칙 준수'라고 적혀 있습니다. 이 줄은 어떤 계약 항목을 검사합니까?

- **A.** Public structure / 공개 구조 ✅
  - [정답] 공개 구조는 defaultPrim, 루트 프림의 kind(component 등), 안정적인 공개 경로, 명명 규칙입니다.
- **B.** Tolerance limits / 허용 오차
  - [오답 · 함정: 허용 오차] 허용 오차는 폴리곤 수, 크기 범위 같은 수치 한계입니다.
- **C.** Dependency rules / 의존성 규칙
  - [오답 · 함정: 의존성] 의존성은 상대 경로, 텍스처 동봉 규칙입니다. 정답의 근거: 공개 구조 = defaultPrim, kind, 경로, 이름입니다.
- **D.** Composition choices / 구성 선택
  - [오답 · 함정: 구성 선택] 구성 선택은 허용 배리언트 세트와 기본 선택입니다.

<details><summary>종합 해설</summary>

정답: A. 공개 구조 = defaultPrim, kind, 경로, 이름입니다.  
  
왜 그런가요?  
공개 구조는 defaultPrim, 루트 프림의 kind(component 등), 안정적인 공개 경로, 명명 규칙입니다.  
  
기억 팁: 남이 보는 겉모습 규칙.  
  
다시 볼 곳: 레슨 「계약으로서의 에셋 가이드라인」 1단계 '계약 항목 1: 단위·축과 공개 구조'

</details>

### Q-D3-201 · 3.7 · Beginner · 기억 · doc-verified

What does 'tolerance' mean in an asset guideline?

> 에셋 가이드라인에서 'tolerance'는 무엇을 뜻합니까?

- **A.** Numeric limits to meet / 에셋이 지켜야 할 수치 한계 ✅
  - [정답] 허용 오차(tolerance)는 폴리곤 수, 크기 범위처럼 에셋이 지켜야 할 수치 한계이며 자동 검사로 확인할 수 있습니다.
- **B.** How patient the reviewers are / 리뷰어가 얼마나 참을성 있는지
  - [오답 · 함정: 일상 의미] 사람의 인내심이 아닙니다. 정답의 근거: tolerance = 수치 한계입니다.
- **C.** A list of allowed file formats / 허용되는 파일 포맷 목록
  - [오답 · 함정: 포맷] 포맷 목록이 아닙니다. 정답의 근거: tolerance = 수치 한계입니다.
- **D.** The delivery deadline in days / 일 단위 납품 마감일
  - [오답 · 함정: 일정] 일정이 아닙니다. 정답의 근거: tolerance = 수치 한계입니다.

<details><summary>종합 해설</summary>

정답: A. tolerance = 수치 한계입니다.  
  
왜 그런가요?  
tolerance는 허용 오차(지켜야 할 수치 한계)입니다. 허용 오차(tolerance)는 폴리곤 수, 크기 범위처럼 에셋이 지켜야 할 수치 한계입니다. 수치라서 자동 검사로 확인할 수 있습니다.  
  
기억 팁: 숫자로 재는 한계.  
  
다시 볼 곳: 레슨 「계약으로서의 에셋 가이드라인」 3단계 '계약 항목 3: 릴리스 식별과 허용 오차', 시험 영어

</details>

### Q-D3-202 · 3.7 · Beginner · 기억 · doc-verified

QA wants to open each delivery in a 'clean environment'. What must that test machine NOT have?

> QA가 납품물을 모두 '깨끗한 환경'에서 열어 보려 합니다. 그 시험 장비에 없어야 하는 것은 무엇입니까?

- **A.** A network connection of any kind / 어떤 종류든 네트워크 연결 전부
  - [오답 · 함정: 오프라인] 네트워크 차단이 핵심이 아닙니다. 정답의 근거: 깨끗한 환경 = 작성자 고유 설정이 없는 곳입니다.
- **B.** Any installed copy of usd-core / 설치된 usd-core 라이브러리 전부
  - [오답 · 함정: 도구 제거] USD를 열 도구는 있어야 합니다. 정답의 근거: 깨끗한 환경 = 작성자 고유 설정이 없는 곳입니다.
- **C.** Author-only paths, plugins, env / 작성자 고유 경로·플러그인·환경변수 ✅
  - [정답] 깨끗한 환경은 작성자의 로컬 경로·플러그인·환경변수가 없는 환경입니다. 깨끗한 환경 = 작성자 고유 설정이 없는 곳입니다.
- **D.** A monitor and keyboard attached / 연결된 모니터와 키보드 장치
  - [오답 · 함정: 하드웨어] 주변 기기와 관계없습니다. 정답의 근거: 깨끗한 환경 = 작성자 고유 설정이 없는 곳입니다.

<details><summary>종합 해설</summary>

정답: C. 깨끗한 환경 = 작성자 고유 설정이 없는 곳입니다.  
  
왜 그런가요?  
clean environment는 작성자의 로컬 경로·플러그인·환경변수가 없는 환경입니다. 반드시 '깨끗한 환경'(작성자의 로컬 경로·플러그인·환경변수가 없는 곳)에서 열어 봐야 합니다.  
  
기억 팁: 남의 PC에서도 열리나.  
  
다시 볼 곳: 레슨 「계약으로서의 에셋 가이드라인」 4단계 '계약은 검증되어야 의미가 있다', 시험 영어

</details>

### Q-D3-203 · 3.7 · Beginner · 기억 · doc-verified

Which automated tool does the lesson name for checking assets against rules?

> 레슨이 규칙 위반 여부를 자동으로 검사하는 도구로 언급한 것은 무엇입니까?

- **A.** usdchecker ✅
  - [정답] usdchecker(또는 최신 UsdValidation 프레임워크) 같은 자동 검사로 규칙 위반을 찾습니다.
- **B.** usdresolve
  - [오답 · 함정: 경로 해석] usdresolve는 에셋 경로가 어디로 해석되는지 보여 주는 도구입니다.
- **C.** usdrecord
  - [오답 · 함정: 렌더 기록] usdrecord는 이미지를 렌더해 기록하는 도구입니다.
- **D.** usdstitch
  - [오답 · 함정: 병합] usdstitch는 레이어를 합치는 도구입니다. 정답의 근거: 규칙 검사는 usdchecker입니다.

<details><summary>종합 해설</summary>

정답: A. 규칙 검사는 usdchecker입니다.  
  
왜 그런가요?  
usdchecker(또는 최신 UsdValidation 프레임워크) 같은 자동 검사로 규칙 위반을 찾고, 반드시 '깨끗한 환경'에서 열어 봐야 합니다.  
  
기억 팁: checker = 검사기.  
  
다시 볼 곳: 레슨 「계약으로서의 에셋 가이드라인」 4단계 '계약은 검증되어야 의미가 있다'

</details>

### Q-D3-204 · 3.7 · Beginner · 이해 · doc-verified

In the architecture-drawing analogy, what happens to a drawing that doesn't meet the delivery spec?

> 건축 도면 비유에서 납품 규격에 맞지 않는 도면은 어떻게 됩니까?

- **A.** It is printed and filed anyway / 어쨌든 출력해 보관한다
  - [오답 · 함정: 보관] 규격 미달은 접수되지 않습니다. 정답의 근거: 규격 미달은 돌려보냅니다.
- **B.** It is fixed quietly by the client / 발주처가 몰래 고친다
  - [오답 · 함정: 몰래 수정] 몰래 고치면 계약이 의미를 잃습니다. 정답의 근거: 규격 미달은 돌려보냅니다.
- **C.** It is accepted if it opened fine / 잘 열렸으면 접수한다
  - [오답 · 함정: 열림 기준] 잘 열렸다는 것은 이유가 되지 않습니다. 정답의 근거: 규격 미달은 돌려보냅니다.
- **D.** It is returned, not accepted / 접수하지 않고 돌려보낸다 ✅
  - [정답] 규격에 안 맞으면 접수하지 않고 돌려보냅니다. 협력사 컴퓨터에서 잘 열렸다는 말은 이유가 되지 않습니다.

<details><summary>종합 해설</summary>

정답: D. 규격 미달은 돌려보냅니다.  
  
왜 그런가요?  
건축 회사는 협력사에 납품 규격을 줍니다. 규격에 안 맞으면 접수하지 않고 돌려보냅니다. 협력사 컴퓨터에서 잘 열렸다는 말은 이유가 되지 않습니다.  
  
기억 팁: 규격 미달 = 반송.  
  
다시 볼 곳: 레슨 「계약으로서의 에셋 가이드라인」 쉬운 비유: 건축 도면 납품 규격

</details>

### Q-D3-205 · 3.7 · Beginner · 기억 · doc-verified

Which dependency rules does the lesson list for an asset contract?

> 레슨이 에셋 계약의 의존성 규칙으로 나열한 것은 무엇입니까?

- **A.** Absolute paths to the author's drive / 작성자 드라이브의 절대 경로
  - [오답 · 함정: 절대 경로] 외부 절대 경로는 금지입니다. 정답의 근거: 상대 경로·동봉, 절대 경로 금지입니다.
- **B.** Relative paths, bundled textures / 상대 경로, 텍스처 동봉 ✅
  - [정답] 의존성은 상대 경로 사용, 텍스처 동봉 방식, 외부 절대 경로 금지입니다.
- **C.** Textures only as web links / 텍스처는 웹 링크로만
  - [오답 · 함정: 외부 링크] 동봉 방식이 기준입니다. 정답의 근거: 상대 경로·동봉, 절대 경로 금지입니다.
- **D.** Any path, as long as it opens / 열리기만 하면 어떤 경로든
  - [오답 · 함정: 열림 기준] 열린다는 것은 이식성의 증거가 아닙니다. 정답의 근거: 상대 경로·동봉, 절대 경로 금지입니다.

<details><summary>종합 해설</summary>

정답: B. 상대 경로·동봉, 절대 경로 금지입니다.  
  
왜 그런가요?  
의존성은 상대 경로 사용, 텍스처 동봉 방식, 외부 절대 경로 금지입니다.  
  
기억 팁: 함께 싸서, 상대 주소로.  
  
다시 볼 곳: 레슨 「계약으로서의 에셋 가이드라인」 2단계 '계약 항목 2: 스키마, 의존성, 구성 선택'

</details>

### Q-D3-206 · 3.7 · Intermediate · 분석 · doc-verified

A vendor says 'it opens perfectly on our workstation' to justify a delivery. Why isn't that proof of portability?

> 벤더가 '우리 워크스테이션에서는 완벽히 열린다'며 납품을 정당화합니다. 왜 이식성의 증거가 아닙니까?

- **A.** Vendors always lie about tests / 벤더는 항상 시험 결과를 속임
  - [오답 · 함정: 불신] 의도가 아니라 환경 의존성이 문제입니다. 정답의 근거: 작성자 PC는 깨끗한 환경이 아닙니다.
- **B.** Workstations are too slow to test / 워크스테이션은 시험하기에 너무 느림
  - [오답 · 함정: 성능] 속도 문제가 아닙니다. 정답의 근거: 작성자 PC는 깨끗한 환경이 아닙니다.
- **C.** USD files only open on servers / USD 파일은 서버에서만 열림
  - [오답 · 함정: 오해] 그런 제약은 없습니다. 정답의 근거: 작성자 PC는 깨끗한 환경이 아닙니다.
- **D.** It may use local paths or plugins / 로컬 경로나 플러그인 덕일 수 있음 ✅
  - [정답] 작성자 PC에서 잘 열린다는 것은 이식성의 증거가 아닙니다. 그 PC에만 있는 절대 경로 텍스처나 플러그인 때문에 열렸을 수 있습니다.

<details><summary>종합 해설</summary>

정답: D. 작성자 PC는 깨끗한 환경이 아닙니다.  
  
왜 그런가요?  
작성자 PC에서 잘 열린다는 것은 이식성의 증거가 아닙니다. 그 PC에만 있는 절대 경로 텍스처나 플러그인 때문에 열렸을 수 있습니다.  
  
기억 팁: 내 집에서 되면 남의 집에서도?  
  
다시 볼 곳: 레슨 「계약으로서의 에셋 가이드라인」 4단계 '계약은 검증되어야 의미가 있다'

</details>

### Q-D3-207 · 3.7 · Intermediate · 적용 · doc-verified

Intake receives a conveyor model authored in millimeters and Y-up, with no metersPerUnit entry, while studio rules demand meters and Z-up. What is the correct intake outcome?

> 접수 단계에 metersPerUnit 항목 없이 밀리미터·Y-up으로 만든 컨베이어 모델이 들어왔고, 스튜디오 규칙은 미터·Z-up을 요구합니다. 올바른 접수 결과는 무엇입니까?

- **A.** Accept it; USD converts units itself / 접수, USD가 단위를 자동 변환
  - [오답 · 함정: 자동 변환] USD는 단위와 축을 자동 변환하지 않습니다. 정답의 근거: 계약 위반은 실패 처리 후 재전송입니다.
- **B.** Fail; resend or logged conversion / 실패 처리, 재전송이나 기록된 변환 ✅
  - [정답] 접수 검증은 납품을 실패로 처리하고, 단위와 축을 제대로 선언해 다시 보내거나 문서로 기록된 변환 절차를 거치도록 요구합니다.
- **C.** Quietly rescale the original file / 원본을 몰래 스케일 조정
  - [오답 · 함정: 몰래 수정] 몰래 고치면 계약이 의미를 잃습니다. 정답의 근거: 계약 위반은 실패 처리 후 재전송입니다.
- **D.** Accept since it opened in their tool / 그쪽 툴에서 열렸으니 접수
  - [오답 · 함정: 열림 기준] 잘 열렸다는 것은 접수 이유가 아닙니다. 정답의 근거: 계약 위반은 실패 처리 후 재전송입니다.

<details><summary>종합 해설</summary>

정답: B. 계약 위반은 실패 처리 후 재전송입니다.  
  
왜 그런가요?  
접수 단계의 검증은 이 납품을 '실패'로 처리하고, 단위와 축을 제대로 선언해 다시 보내거나 문서로 기록된 변환 절차를 거치도록 요구해야 합니다.  
  
기억 팁: 규격 미달은 반송.  
  
다시 볼 곳: 레슨 「계약으로서의 에셋 가이드라인」 5단계 '계약을 지키지 않은 납품이 들어오면'

</details>

### Q-D3-208 · 3.7 · Intermediate · 분석 · doc-verified

To save time, an integrator silently fixes the scale of every vendor file before use. Why does the lesson object?

> 시간을 아끼려고 통합 담당자가 모든 벤더 파일의 스케일을 사용 전에 몰래 고칩니다. 레슨이 반대하는 이유는 무엇입니까?

- **A.** Vendors own the integrator's PC / 벤더가 통합 담당자 PC를 소유
  - [오답 · 함정: 무관] 소유권 문제가 아닙니다. 정답의 근거: 몰래 고치면 계약이 무력해집니다.
- **B.** Scaling breaks every USD file / 스케일 조정은 모든 USD 파일을 깨뜨림
  - [오답 · 함정: 과장] 파일이 깨진다는 것이 이유가 아닙니다. 정답의 근거: 몰래 고치면 계약이 무력해집니다.
- **C.** It makes the contract meaningless / 계약이 의미를 잃는다 ✅
  - [정답] 원본을 몰래 고쳐 쓰면 계약이 의미를 잃습니다. 위반은 접수 단계에서 실패로 처리하고 다시 받아야 합니다.
- **D.** USD already did the scaling / USD가 이미 스케일을 맞춤
  - [오답 · 함정: 자동 변환] USD는 단위를 자동 변환하지 않습니다. 정답의 근거: 몰래 고치면 계약이 무력해집니다.

<details><summary>종합 해설</summary>

정답: C. 몰래 고치면 계약이 무력해집니다.  
  
왜 그런가요?  
협력사 도구에서 잘 열렸다는 이유로 받아들이거나, 원본을 몰래 고쳐 쓰면 계약이 의미를 잃습니다. USD는 단위와 축을 자동으로 변환해 주지 않습니다.  
  
기억 팁: 몰래 고침 = 계약 무시.  
  
다시 볼 곳: 레슨 「계약으로서의 에셋 가이드라인」 6단계 '몰래 고치지 않는다'

</details>

### Q-D3-209 · 3.7 · Intermediate · 적용 · doc-verified

A guideline says 'meshes under 50,000 triangles, height 0.5–2 m'. Which contract item is this, and how is it checked?

> 가이드라인에 '메시는 삼각형 5만 개 미만, 높이 0.5~2m'라고 적혀 있습니다. 어떤 계약 항목이며 어떻게 확인합니까?

- **A.** Tolerance; auto-checked / 허용 오차, 자동 검사로 확인 ✅
  - [정답] 허용 오차는 폴리곤 수, 크기 범위처럼 수치 한계이며, 수치라서 자동 검사로 확인할 수 있습니다.
- **B.** Public structure; checked by eye / 공개 구조, 눈으로 확인
  - [오답 · 함정: 항목 혼동] 공개 구조는 defaultPrim·kind 등입니다.
- **C.** Release ID; checked in assetInfo / 릴리스 식별, assetInfo로 확인
  - [오답 · 함정: 항목 혼동] 릴리스 식별은 버전 표기 방식입니다. 정답의 근거: 수치 한계 = 허용 오차, 자동 검사 가능입니다.
- **D.** Dependencies; checked by zipping / 의존성, 압축해서 확인
  - [오답 · 함정: 항목 혼동] 의존성은 경로·동봉 규칙입니다. 정답의 근거: 수치 한계 = 허용 오차, 자동 검사 가능입니다.

<details><summary>종합 해설</summary>

정답: A. 수치 한계 = 허용 오차, 자동 검사 가능입니다.  
  
왜 그런가요?  
허용 오차(tolerance)는 폴리곤 수, 크기 범위처럼 에셋이 지켜야 할 수치 한계입니다. 수치라서 자동 검사로 확인할 수 있습니다.  
  
기억 팁: 숫자는 기계가 잰다.  
  
다시 볼 곳: 레슨 「계약으로서의 에셋 가이드라인」 3단계 '계약 항목 3: 릴리스 식별과 허용 오차'

</details>

### Q-D3-210 · 3.7 · Intermediate · 분석 · doc-verified

A studio wrote a thorough guideline but never runs any checks on deliveries. What does the lesson say about this?

> 스튜디오가 꼼꼼한 가이드라인을 썼지만 납품물에 검사를 전혀 실행하지 않습니다. 레슨은 이에 대해 무엇이라고 합니까?

- **A.** Only verified contracts matter / 계약은 검증해야 의미가 있다 ✅
  - [정답] 계약은 usdchecker 같은 자동 검사와 깨끗한 환경에서 열어 보기로 검증되어야 의미가 있습니다.
- **B.** Writing it down is enough / 적어 두는 것으로 충분
  - [오답 · 함정: 문서만] 검증 없는 가이드라인은 흔한 실수입니다. 정답의 근거: 검증 없는 계약은 의미가 없습니다.
- **C.** Checks are only for big studios / 검사는 큰 스튜디오에만 필요
  - [오답 · 함정: 규모] 규모와 관계없이 검증이 필요합니다. 정답의 근거: 검증 없는 계약은 의미가 없습니다.
- **D.** USD checks contracts on open / USD가 열 때 계약을 검사
  - [오답 · 함정: 자동 검사 오해] USD가 가이드라인을 자동으로 검사하지 않습니다.

<details><summary>종합 해설</summary>

정답: A. 검증 없는 계약은 의미가 없습니다.  
  
왜 그런가요?  
계약은 usdchecker 같은 자동 검사와 '깨끗한 환경'에서 열어 보기로 검증되어야 의미가 있습니다. usdchecker(또는 최신 UsdValidation 프레임워크) 같은 자동 검사로 규칙 위반을 찾습니다.  
  
기억 팁: 규격서만 있고 검수대가 없으면 무용.  
  
다시 볼 곳: 레슨 「계약으로서의 에셋 가이드라인」 4단계 '계약은 검증되어야 의미가 있다', 핵심 먼저: 3줄 요약

</details>

### Q-D3-211 · 3.7 · Intermediate · 적용 · doc-verified

A guideline must state which variant sets an asset may expose and which one is selected by default. Which contract item covers this?

> 가이드라인이 에셋이 노출할 수 있는 배리언트 세트와 기본 선택을 정해야 합니다. 어떤 계약 항목입니까?

- **A.** Unit and axis rules / 단위·축
  - [오답 · 함정: 항목 혼동] 단위·축은 metersPerUnit, upAxis입니다.
- **B.** Composition choices / 구성 선택 ✅
  - [정답] 구성 선택은 허용되는 배리언트 세트와 기본 선택입니다. 배리언트 규칙 = 구성 선택입니다.
- **C.** Tolerances / 허용 오차
  - [오답 · 함정: 항목 혼동] 허용 오차는 수치 한계입니다. 정답의 근거: 배리언트 규칙 = 구성 선택입니다.
- **D.** Release IDs / 릴리스 식별
  - [오답 · 함정: 항목 혼동] 릴리스 식별은 버전 표기입니다. 정답의 근거: 배리언트 규칙 = 구성 선택입니다.

<details><summary>종합 해설</summary>

정답: B. 배리언트 규칙 = 구성 선택입니다.  
  
왜 그런가요?  
구성 선택은 허용되는 배리언트 세트와 기본 선택입니다. 가이드라인에는 단위·축, 공개 구조, 스키마, 의존성, 배리언트, 릴리스 식별, 허용 오차를 적습니다.  
  
기억 팁: 고를 수 있는 메뉴와 기본 메뉴.  
  
다시 볼 곳: 레슨 「계약으로서의 에셋 가이드라인」 2단계 '계약 항목 2: 스키마, 의존성, 구성 선택', 핵심 먼저: 3줄 요약

</details>

### Q-D3-212 · 3.7 · Intermediate · 적용 · doc-verified

A guideline lists 'must use UsdPhysics for mass; custom data under sss:'. Which contract item is this?

> 가이드라인에 '질량은 UsdPhysics 사용, 커스텀 데이터는 sss: 아래'라고 적혀 있습니다. 어떤 계약 항목입니까?

- **A.** Public structure / 공개 구조
  - [오답 · 함정: 항목 혼동] 공개 구조는 defaultPrim·kind·경로입니다.
- **B.** Dependency rules / 의존성 규칙
  - [오답 · 함정: 항목 혼동] 의존성은 경로·동봉 규칙입니다. 정답의 근거: 스키마·네임스페이스 = 스키마 항목입니다.
- **C.** Schema rules / 스키마 규칙 ✅
  - [정답] 스키마 항목은 사용해야/사용하면 안 되는 스키마, 커스텀 프로퍼티 네임스페이스입니다.
- **D.** Tolerance rules / 허용 오차
  - [오답 · 함정: 항목 혼동] 허용 오차는 수치 한계입니다. 정답의 근거: 스키마·네임스페이스 = 스키마 항목입니다.

<details><summary>종합 해설</summary>

정답: C. 스키마·네임스페이스 = 스키마 항목입니다.  
  
왜 그런가요?  
스키마는 사용해야/사용하면 안 되는 스키마, 커스텀 프로퍼티 네임스페이스입니다.  
  
기억 팁: 어떤 서식을 쓸지.  
  
다시 볼 곳: 레슨 「계약으로서의 에셋 가이드라인」 2단계 '계약 항목 2: 스키마, 의존성, 구성 선택'

</details>

### Q-D3-213 · 3.7 · Intermediate · 분석 · doc-verified

A delivered asset opens fine for the vendor but shows missing textures for the client. The texture paths read 'D:/vendor/tex/wood.png'. Which rule was broken?

> 납품 에셋이 벤더에게는 잘 열리지만 고객에게는 텍스처가 빠져 보입니다. 텍스처 경로는 'D:/vendor/tex/wood.png'입니다. 어떤 규칙을 어겼습니까?

- **A.** Polygons under a limit / 폴리곤 수 제한
  - [오답 · 함정: 항목 혼동] 허용 오차 증상이 아닙니다. 정답의 근거: 절대 경로는 작성자 PC에서만 열립니다.
- **B.** No variant sets allowed at all / 배리언트 세트 금지
  - [오답 · 함정: 항목 혼동] 배리언트와 관계없는 증상입니다. 정답의 근거: 절대 경로는 작성자 PC에서만 열립니다.
- **C.** Kind must be assembly / kind는 assembly여야 함
  - [오답 · 함정: 항목 혼동] kind 규칙과 관계없습니다. 정답의 근거: 절대 경로는 작성자 PC에서만 열립니다.
- **D.** No external absolute paths / 외부 절대 경로 금지 ✅
  - [정답] 의존성 규칙은 상대 경로 사용, 텍스처 동봉 방식, 외부 절대 경로 금지입니다. 작성자 PC에만 있는 경로라 고객 환경에서는 찾을 수 없습니다.

<details><summary>종합 해설</summary>

정답: D. 절대 경로는 작성자 PC에서만 열립니다.  
  
왜 그런가요?  
의존성은 상대 경로 사용, 텍스처 동봉 방식, 외부 절대 경로 금지입니다. 작성자 PC에서 잘 열린다는 것은 이식성의 증거가 아닙니다. 그 PC에만 있는 절대 경로 텍스처나 플러그인 때문에 열렸을 수 있습니다.  
  
기억 팁: D: 드라이브는 내 PC에만.  
  
다시 볼 곳: 레슨 「계약으로서의 에셋 가이드라인」 2단계 '계약 항목 2: 스키마, 의존성, 구성 선택', 4단계 '계약은 검증되어야 의미가 있다'

</details>

### Q-D3-214 · 3.7 · Advanced · 분석 · 심화 · code-verified

An intake script inspects a vendor stage that authored nothing about units or axes. What does this code print?

> 접수 스크립트가 단위·축을 전혀 작성하지 않은 벤더 스테이지를 검사합니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, UsdGeom
intake = Usd.Stage.CreateInMemory()
intake.DefinePrim("/VendorPart", "Xform")
print(UsdGeom.GetStageMetersPerUnit(intake), UsdGeom.GetStageUpAxis(intake))
```

- **A.** 1.0 Y
  - [오답 · 함정: 단위 착각] metersPerUnit 폴백은 0.01입니다. 정답의 근거: 미작성 단위·축은 0.01·Y입니다.
- **B.** 1.0 Z
  - [오답 · 함정: 직관] 작성하지 않으면 미터·Z-up이 되지 않습니다. 정답의 근거: 미작성 단위·축은 0.01·Y입니다.
- **C.** 0.01 Y ✅
  - [정답] metersPerUnit, upAxis를 작성하지 않으면 각각 0.01, Y가 폴백입니다. 미터·Z-up 계약이라면 실패로 처리됩니다.
- **D.** None None
  - [오답 · 함정: 값 없음] 작성하지 않아도 폴백 값이 돌아옵니다. 정답의 근거: 미작성 단위·축은 0.01·Y입니다.

<details><summary>종합 해설</summary>

정답: C. 미작성 단위·축은 0.01·Y입니다.  
  
왜 그런가요?  
단위와 축은 metersPerUnit, upAxis를 명시합니다(작성하지 않으면 각각 0.01, Y가 폴백).  
  
기억 팁: 안 적으면 cm·Y.  
  
다시 볼 곳: 레슨 「계약으로서의 에셋 가이드라인」 1단계 '계약 항목 1: 단위·축과 공개 구조'

</details>

### Q-D3-215 · 3.7 · Advanced · 분석 · 심화 · code-verified

A contract checker requires meters, Z-up, and a defaultPrim. The vendor set Z-up and a defaultPrim only. What does this code print?

> 계약 검사기는 미터, Z-up, defaultPrim을 요구합니다. 벤더는 Z-up과 defaultPrim만 설정했습니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, UsdGeom
def contract_problems(stage):
    problems = []
    if UsdGeom.GetStageMetersPerUnit(stage) != 1.0: problems.append("units")
    if UsdGeom.GetStageUpAxis(stage) != UsdGeom.Tokens.z: problems.append("axis")
    if not stage.GetDefaultPrim(): problems.append("defaultPrim")
    return problems
delivery = Usd.Stage.CreateInMemory()
delivery.SetDefaultPrim(delivery.DefinePrim("/Pallet", "Xform"))
UsdGeom.SetStageUpAxis(delivery, UsdGeom.Tokens.z)
print(contract_problems(delivery))
```

- **A.** []
  - [오답 · 함정: 통과 착각] 작성하지 않은 단위는 1.0이 아니라 0.01입니다.
- **B.** ['units'] ✅
  - [정답] metersPerUnit을 작성하지 않아 폴백 0.01이 되므로 단위 검사만 실패합니다. 축과 defaultPrim은 통과합니다.
- **C.** ['units', 'axis']
  - [오답 · 함정: 축 실패 착각] Z-up을 설정했으므로 축은 통과합니다. 정답의 근거: 자동 검사가 미작성 단위를 잡아냅니다.
- **D.** ['defaultPrim']
  - [오답 · 함정: 기본 프림 착각] defaultPrim은 설정되어 있습니다. 정답의 근거: 자동 검사가 미작성 단위를 잡아냅니다.

<details><summary>종합 해설</summary>

정답: B. 자동 검사가 미작성 단위를 잡아냅니다.  
  
왜 그런가요?  
단위와 축은 metersPerUnit, upAxis를 명시합니다(작성하지 않으면 각각 0.01, Y가 폴백). 계약은 usdchecker 같은 자동 검사와 '깨끗한 환경'에서 열어 보기로 검증되어야 의미가 있습니다.  
  
기억 팁: 적지 않은 단위는 검사에서 걸린다.  
  
다시 볼 곳: 레슨 「계약으로서의 에셋 가이드라인」 1단계 '계약 항목 1: 단위·축과 공개 구조', 핵심 먼저: 3줄 요약

</details>

### Q-D3-216 · 3.7 · Advanced · 분석 · 심화 · code-verified

An intake rule flags texture paths that are not relative. Two asset attributes are checked. What does this code print?

> 접수 규칙이 상대 경로가 아닌 텍스처 경로를 표시합니다. 두 에셋 어트리뷰트를 검사합니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
dock = Usd.Stage.CreateInMemory()
look = dock.DefinePrim("/Pallet/Look")
look.CreateAttribute("albedoA", Sdf.ValueTypeNames.Asset).Set(Sdf.AssetPath("C:/Users/kim/wood.png"))
look.CreateAttribute("albedoB", Sdf.ValueTypeNames.Asset).Set(Sdf.AssetPath("./textures/wood.png"))
flagged = [a.GetName() for a in look.GetAttributes()
           if a.GetTypeName() == Sdf.ValueTypeNames.Asset and not a.Get().path.startswith("./")]
print(flagged)
```

- **A.** ['albedoA'] ✅
  - [정답] albedoA는 작성자 PC의 절대 경로라 표시되고, albedoB는 ./로 시작하는 상대 경로라 통과합니다.
- **B.** ['albedoB']
  - [오답 · 함정: 반대] 상대 경로가 규칙에 맞습니다. 정답의 근거: 외부 절대 경로는 접수에서 걸러냅니다.
- **C.** ['albedoA', 'albedoB']
  - [오답 · 함정: 모두 실패] 상대 경로는 통과합니다. 정답의 근거: 외부 절대 경로는 접수에서 걸러냅니다.
- **D.** []
  - [오답 · 함정: 모두 통과] 절대 경로는 외부 절대 경로 금지 규칙에 걸립니다.

<details><summary>종합 해설</summary>

정답: A. 외부 절대 경로는 접수에서 걸러냅니다.  
  
왜 그런가요?  
의존성은 상대 경로 사용, 텍스처 동봉 방식, 외부 절대 경로 금지입니다.  
  
기억 팁: C: 드라이브 경로 = 반송.  
  
다시 볼 곳: 레슨 「계약으로서의 에셋 가이드라인」 2단계 '계약 항목 2: 스키마, 의존성, 구성 선택'

</details>

### Q-D3-217 · 3.7 · Advanced · 분석 · doc-verified

A vendor asset passed usdchecker on the vendor's own PC, has no metersPerUnit, and uses absolute texture paths. Which intake decision follows the lesson?

> 벤더 에셋이 벤더 PC에서 usdchecker를 통과했지만 metersPerUnit이 없고 텍스처는 절대 경로입니다. 레슨에 맞는 접수 결정은 무엇입니까?

- **A.** Accept; USD will convert units / 접수, USD가 단위를 변환
  - [오답 · 함정: 자동 변환] USD는 단위와 축을 자동 변환하지 않습니다. 정답의 근거: 깨끗한 환경 검증 + 위반은 실패 처리입니다.
- **B.** Accept; usdchecker already passed / 접수, usdchecker를 이미 통과
  - [오답 · 함정: 부분 검증] 작성자 환경의 통과만으로는 부족합니다. 정답의 근거: 깨끗한 환경 검증 + 위반은 실패 처리입니다.
- **C.** Accept and fix paths quietly / 접수하고 경로를 몰래 수정
  - [오답 · 함정: 몰래 수정] 몰래 고치면 계약이 의미를 잃습니다. 정답의 근거: 깨끗한 환경 검증 + 위반은 실패 처리입니다.
- **D.** Fail it; retest cleanly / 실패 처리, 깨끗한 환경에서 재시험 ✅
  - [정답] 작성자 PC 통과는 이식성의 증거가 아니며, 단위 미작성과 절대 경로는 계약 위반입니다. 실패 처리 후 다시 받고 깨끗한 환경에서 확인합니다.

<details><summary>종합 해설</summary>

정답: D. 깨끗한 환경 검증 + 위반은 실패 처리입니다.  
  
왜 그런가요?  
작성자 PC에서 잘 열린다는 것은 이식성의 증거가 아닙니다. 계약을 어긴 납품은 접수 단계에서 실패로 처리하고 다시 받습니다. USD는 단위와 축을 자동 변환하지 않습니다.  
  
기억 팁: 남의 PC에서, 규격대로.  
  
다시 볼 곳: 레슨 「계약으로서의 에셋 가이드라인」 4단계 '계약은 검증되어야 의미가 있다', 핵심 먼저: 3줄 요약

</details>

### Q-D3-218 · 3.8 · Beginner · 이해 · doc-verified

A manager says 'let's turn on every USD performance feature'. What should come first according to the lesson?

> 매니저가 'USD 성능 기능을 전부 켜자'고 합니다. 레슨에 따르면 무엇이 먼저입니까?

- **A.** Buy faster workstations for all / 모두에게 더 빠른 장비 구매
  - [오답 · 함정: 장비] 원인을 모른 채 투자하는 것입니다. 정답의 근거: 측정이 먼저입니다.
- **B.** Convert all references to payloads / 모든 레퍼런스를 페이로드로 변환
  - [오답 · 함정: 일괄 적용] 측정 없이 기능부터 적용하는 것은 흔한 실수입니다.
- **C.** Measure where the bottleneck is / 병목 위치부터 측정 ✅
  - [정답] 막연한 기대 대신 먼저 병목을 측정하고 그에 맞는 기능을 고르는 것이 핵심입니다.
- **D.** Make every prim instanceable / 모든 프림을 instanceable로
  - [오답 · 함정: 일괄 적용] 병목이 반복 메모리가 아닐 수 있습니다. 정답의 근거: 측정이 먼저입니다.

<details><summary>종합 해설</summary>

정답: C. 측정이 먼저입니다.  
  
왜 그런가요?  
'USD 기능을 쓰면 빨라진다'는 막연한 기대 대신, 먼저 병목을 측정하고 그에 맞는 기능을 고르는 것이 이 과제의 핵심입니다. 먼저 측정해서 병목이 어디인지(로딩, 반복 메모리, 덮어쓰기, 사람·프로세스) 확인합니다.  
  
기억 팁: 약보다 검사 먼저.  
  
다시 볼 곳: 레슨 「측정된 병목에 맞는 기능 선택」 1단계 '측정이 먼저', 핵심 먼저: 3줄 요약

</details>

### Q-D3-219 · 3.8 · Beginner · 기억 · doc-verified

A factory scene takes minutes to open and runs out of memory. Which feature set does the lesson match to this?

> 공장 씬을 여는 데 몇 분이 걸리고 메모리가 부족합니다. 레슨이 이 증상에 연결한 기능은 무엇입니까?

- **A.** Ownership rules and layer splits / 소유권 규칙과 레이어 분리
  - [오답 · 함정: 덮어쓰기용] 덮어쓰기 문제의 해결책입니다. 정답의 근거: 열기 느림·메모리 부족 = 페이로드 계열입니다.
- **B.** Payloads, LoadNone, population mask / 페이로드·로드 정책·마스크 ✅
  - [정답] 열기가 오래 걸리고 메모리가 부족하면 페이로드 + 로드 정책(LoadNone 후 필요한 부분만 로드), 스테이지 population mask를 씁니다.
- **C.** Review process improvements / 리뷰 절차 개선
  - [오답 · 함정: 프로세스용] 승인 지연의 해결책입니다. 정답의 근거: 열기 느림·메모리 부족 = 페이로드 계열입니다.
- **D.** A larger fix sublayer on top / 위에 더 큰 fix 서브레이어
  - [오답 · 함정: 무관] 로딩 병목과 관계없습니다. 정답의 근거: 열기 느림·메모리 부족 = 페이로드 계열입니다.

<details><summary>종합 해설</summary>

정답: B. 열기 느림·메모리 부족 = 페이로드 계열입니다.  
  
왜 그런가요?  
씬을 여는 데 오래 걸리고 메모리가 부족하면 페이로드 + 로드 정책(LoadNone 후 필요한 부분만 로드), 스테이지 population mask를 씁니다.  
  
기억 팁: 필요한 방만 불 켜기.  
  
다시 볼 곳: 레슨 「측정된 병목에 맞는 기능 선택」 2단계 '열기가 느리고 메모리 부족 → 페이로드'

</details>

### Q-D3-220 · 3.8 · Beginner · 기억 · doc-verified

A warehouse has the same shelf repeated thousands of times, bloating memory. Which feature fits?

> 창고에 같은 선반이 수천 번 반복되어 메모리가 비대합니다. 어떤 기능이 맞습니까?

- **A.** Renaming each shelf uniquely / 선반마다 고유 이름 부여
  - [오답 · 함정: 이름] 이름은 메모리를 줄이지 않습니다. 정답의 근거: 같은 물체 반복 = 인스턴싱입니다.
- **B.** A slower review approval process / 더 느린 리뷰 승인 절차
  - [오답 · 함정: 프로세스] 반복 메모리 문제와 관계없습니다. 정답의 근거: 같은 물체 반복 = 인스턴싱입니다.
- **C.** Adding one sublayer per shelf / 선반마다 서브레이어 하나 추가
  - [오답 · 함정: 레이어 남발] 레이어를 늘리면 오히려 무거워집니다. 정답의 근거: 같은 물체 반복 = 인스턴싱입니다.
- **D.** Instanceable references / 인스턴싱 사용 ✅
  - [정답] 같은 물체가 수천 개 반복되어 메모리·씬 그래프가 비대하면 인스턴싱(instanceable 레퍼런스)을 씁니다.

<details><summary>종합 해설</summary>

정답: D. 같은 물체 반복 = 인스턴싱입니다.  
  
왜 그런가요?  
같은 물체(선반, 로봇, 부품)가 수천 개 반복되어 메모리·씬 그래프가 비대하면 인스턴싱(instanceable 레퍼런스)을 씁니다.  
  
기억 팁: 도장 하나로 수천 번.  
  
다시 볼 곳: 레슨 「측정된 병목에 맞는 기능 선택」 3단계 '같은 물체 수천 개 → 인스턴싱'

</details>

### Q-D3-221 · 3.8 · Beginner · 기억 · doc-verified

For a very large number of simple copies, such as gravel or bolts, which tool does the lesson recommend?

> 자갈이나 볼트처럼 매우 많은 단순 복제에는 레슨이 어떤 도구를 권합니까?

- **A.** A review checklist / 리뷰 체크리스트
  - [오답 · 함정: 프로세스용] 프로세스 도구입니다. 정답의 근거: 대량 단순 복제 = PointInstancer입니다.
- **B.** A payload per bolt / 볼트마다 페이로드 하나씩
  - [오답 · 함정: 페이로드] 개별 페이로드는 복제 표현에 무겁습니다. 정답의 근거: 대량 단순 복제 = PointInstancer입니다.
- **C.** Ownership rules / 소유권 규칙 정의
  - [오답 · 함정: 덮어쓰기용] 팀 간 덮어쓰기 해결책입니다. 정답의 근거: 대량 단순 복제 = PointInstancer입니다.
- **D.** PointInstancer ✅
  - [정답] 매우 많은 단순 복제는 PointInstancer가 알맞습니다. 대량 단순 복제 = PointInstancer입니다.

<details><summary>종합 해설</summary>

정답: D. 대량 단순 복제 = PointInstancer입니다.  
  
왜 그런가요?  
같은 물체가 수천 개 반복되면 인스턴싱(instanceable 레퍼런스)을 씁니다. 매우 많은 단순 복제는 PointInstancer가 알맞습니다.  
  
기억 팁: 점마다 복제.  
  
다시 볼 곳: 레슨 「측정된 병목에 맞는 기능 선택」 3단계 '같은 물체 수천 개 → 인스턴싱'

</details>

### Q-D3-222 · 3.8 · Beginner · 이해 · doc-verified

Schedules slip because one supervisor approves every review and is always backlogged. What kind of bottleneck is this?

> 감독 한 명이 모든 리뷰를 승인하느라 늘 밀려 일정이 지연됩니다. 어떤 종류의 병목입니까?

- **A.** A repeated memory bottleneck / 반복 메모리 병목
  - [오답 · 함정: 메모리] 메모리 증상이 아닙니다. 정답의 근거: 승인 지연 = 프로세스 병목입니다.
- **B.** A file loading bottleneck / 파일 로딩 속도 병목
  - [오답 · 함정: 로딩] 파일 열기 문제가 아닙니다. 정답의 근거: 승인 지연 = 프로세스 병목입니다.
- **C.** A people/process bottleneck / 사람·프로세스 병목 ✅
  - [정답] 리뷰 승인이 늦어서 일정이 지연되면 리뷰 담당자·절차를 정비합니다. 이것은 프로세스 문제입니다.
- **D.** A render speed bottleneck / 렌더 속도 병목
  - [오답 · 함정: 렌더] 렌더러 문제가 아닙니다. 정답의 근거: 승인 지연 = 프로세스 병목입니다.

<details><summary>종합 해설</summary>

정답: C. 승인 지연 = 프로세스 병목입니다.  
  
왜 그런가요?  
리뷰 승인이 늦어서 일정이 지연되면 리뷰 담당자·절차를 정비합니다. 이것은 프로세스 문제입니다.  
  
기억 팁: 줄 선 결재함.  
  
다시 볼 곳: 레슨 「측정된 병목에 맞는 기능 선택」 4단계 '덮어쓰기와 승인 지연 → 사람과 절차'

</details>

### Q-D3-223 · 3.8 · Beginner · 기억 · doc-verified

What is a 'representative scene' in performance testing?

> 성능 시험에서 'representative scene'은 무엇입니까?

- **A.** A scene with no geometry at all / 형상이 전혀 없는 씬
  - [오답 · 함정: 빈 씬] 실제 특성을 반영하지 못합니다. 정답의 근거: 대표 씬 = 실제 규모와 비슷한 씬입니다.
- **B.** The smallest scene that still opens / 열리는 씬 중 가장 작은 것
  - [오답 · 함정: 작은 씬] 작은 씬의 결과는 실제 씬을 보장하지 않습니다. 정답의 근거: 대표 씬 = 실제 규모와 비슷한 씬입니다.
- **C.** A scene chosen by the client's CEO / 고객사 대표가 고른 씬
  - [오답 · 함정: 선정자] 누가 골랐는지가 기준이 아닙니다. 정답의 근거: 대표 씬 = 실제 규모와 비슷한 씬입니다.
- **D.** A scene close to real production scale / 실제 규모와 비슷한 대표 씬 ✅
  - [정답] representative scene은 실제 규모와 비슷한 대표 씬이며, 변경 후 효과는 이런 씬에서 다시 측정합니다.

<details><summary>종합 해설</summary>

정답: D. 대표 씬 = 실제 규모와 비슷한 씬입니다.  
  
왜 그런가요?  
representative scene은 실제 규모와 비슷한 대표 씬입니다. 변경 후에는 실제 규모와 비슷한 대표 씬에서 다시 측정해 효과를 확인합니다.  
  
기억 팁: 실전 크기로 다시 잰다.  
  
다시 볼 곳: 레슨 「측정된 병목에 맞는 기능 선택」 시험 영어, 핵심 먼저: 3줄 요약

</details>

### Q-D3-224 · 3.8 · Beginner · 이해 · doc-verified

In the hospital analogy, what corresponds to 'checking again later whether you recovered'?

> 병원 비유에서 '나중에 다시 검사해 나았는지 확인하는 것'은 무엇에 해당합니까?

- **A.** Turning on every feature at once / 모든 기능을 한꺼번에 켜기
  - [오답 · 함정: 일괄 처방] 검사 없는 처방에 해당합니다. 정답의 근거: 재검사 = 변경 후 재측정입니다.
- **B.** Re-measuring after the change / 변경 후 다시 측정 ✅
  - [정답] 검사로 원인을 찾고, 처방을 받고, 다시 검사해 나았는지 확인하듯 USD 성능 개선도 측정 → 처방 → 재측정 순서입니다.
- **C.** Skipping measurement entirely / 측정을 완전히 건너뛰기
  - [오답 · 함정: 검사 생략] 비유와 반대되는 행동입니다. 정답의 근거: 재검사 = 변경 후 재측정입니다.
- **D.** Testing only on a tiny scene / 아주 작은 씬에서만 시험
  - [오답 · 함정: 작은 씬] 작은 씬 결과는 실제를 보장하지 않습니다. 정답의 근거: 재검사 = 변경 후 재측정입니다.

<details><summary>종합 해설</summary>

정답: B. 재검사 = 변경 후 재측정입니다.  
  
왜 그런가요?  
아프다고 아무 약이나 먹지 않습니다. 먼저 검사로 원인을 찾고, 원인에 맞는 처방을 받고, 나중에 다시 검사해 나았는지 확인합니다. USD 성능 개선도 측정 → 처방 → 재측정 순서입니다.  
  
기억 팁: 검사 → 처방 → 재검사.  
  
다시 볼 곳: 레슨 「측정된 병목에 맞는 기능 선택」 쉬운 비유: 병원 진료

</details>

### Q-D3-225 · 3.8 · Beginner · 기억 · doc-verified

A lead says 'open the factory with a population mask on Bay 7'. What will that mask do?

> 리드가 '7번 구역에 population mask를 걸고 공장을 열라'고 합니다. 그 마스크는 무엇을 합니까?

- **A.** Limit which paths load / 불러올 경로를 제한한다 ✅
  - [정답] population mask는 스테이지에 불러올 경로를 제한하는 마스크입니다.
- **B.** Hides prims only in the viewer / 뷰어에서만 프림을 숨긴다
  - [오답 · 함정: 표시] 표시가 아니라 스테이지 구성 범위를 제한합니다. 정답의 근거: population mask = 불러올 경로 제한입니다.
- **C.** Encrypts the layer file / 레이어 파일을 암호화한다
  - [오답 · 함정: 보안] 암호화 기능이 아닙니다. 정답의 근거: population mask = 불러올 경로 제한입니다.
- **D.** Merges all layers into one / 모든 레이어를 하나로 합친다
  - [오답 · 함정: 병합] 병합 기능이 아닙니다. 정답의 근거: population mask = 불러올 경로 제한입니다.

<details><summary>종합 해설</summary>

정답: A. population mask = 불러올 경로 제한입니다.  
  
왜 그런가요?  
population mask는 스테이지에 불러올 경로를 제한하는 마스크입니다. 씬을 여는 데 오래 걸리고 메모리가 부족하면 페이로드 + 로드 정책(LoadNone 후 필요한 부분만 로드), 스테이지 population mask를 씁니다.  
  
기억 팁: 필요한 구역만 펼치기.  
  
다시 볼 곳: 레슨 「측정된 병목에 맞는 기능 선택」 2단계 '열기가 느리고 메모리 부족 → 페이로드', 시험 영어

</details>

### Q-D3-226 · 3.8 · Intermediate · 분석 · doc-verified

A TD proposes converting references to payloads to fix a slow approval queue. What does the lesson say?

> TD가 느린 승인 대기열을 고치려고 레퍼런스를 페이로드로 바꾸자고 제안합니다. 레슨은 무엇이라고 합니까?

- **A.** Add a layer for each approver / 승인자마다 레이어 추가
  - [오답 · 함정: 레이어] 레이어로 승인 속도가 바뀌지 않습니다. 정답의 근거: 프로세스 병목에는 프로세스 해결책입니다.
- **B.** Payloads speed up all approvals / 페이로드는 모든 승인을 빠르게 한다
  - [오답 · 함정: 기능 만능] 승인 대기열은 기술 기능으로 풀리지 않습니다. 정답의 근거: 프로세스 병목에는 프로세스 해결책입니다.
- **C.** Use instancing instead of payloads / 페이로드 대신 인스턴싱 사용
  - [오답 · 함정: 다른 기능] 어떤 USD 기능도 프로세스 병목을 풀지 않습니다.
- **D.** It won't help; fix the process / 효과 없음, 절차를 정비 ✅
  - [정답] 승인 대기열이 느린 문제는 레퍼런스를 페이로드로 바꾼다고 해결되지 않습니다. 병목이 사람/프로세스에 있으면 해결책도 프로세스입니다.

<details><summary>종합 해설</summary>

정답: D. 프로세스 병목에는 프로세스 해결책입니다.  
  
왜 그런가요?  
승인 대기열이 느린 문제는 레퍼런스를 페이로드로 바꾼다고 해결되지 않습니다. 병목이 '사람/프로세스'에 있으면 해결책도 프로세스입니다.  
  
기억 팁: 결재 줄은 약으로 안 줄어든다.  
  
다시 볼 곳: 레슨 「측정된 병목에 맞는 기능 선택」 5단계 '병목이 사람이면 해결책도 프로세스'

</details>

### Q-D3-227 · 3.8 · Intermediate · 적용 · doc-verified

Lighting and layout keep overwriting each other, causing rework every week. Which remedies does the lesson match?

> 조명팀과 레이아웃팀이 서로 계속 덮어써서 매주 재작업이 생깁니다. 레슨이 연결한 해결책은 무엇입니까?

- **A.** Ownership and layer rules / 소유권·레이어 분리·편집 대상 규칙 ✅
  - [정답] 여러 팀이 서로의 작업을 덮어써서 재작업이 생기면 소유권 정의, 레이어 분리, 편집 대상 규칙으로 풉니다.
- **B.** Payloads with LoadNone on open / 열 때 LoadNone과 페이로드
  - [오답 · 함정: 로딩용] 로딩 병목의 해결책입니다. 정답의 근거: 덮어쓰기 = 소유권·레이어·편집 대상 규칙입니다.
- **C.** PointInstancer for every light / 모든 조명에 PointInstancer
  - [오답 · 함정: 복제용] 대량 복제의 해결책입니다. 정답의 근거: 덮어쓰기 = 소유권·레이어·편집 대상 규칙입니다.
- **D.** A faster renderer on every PC / 모든 PC에 더 빠른 렌더러
  - [오답 · 함정: 장비] 덮어쓰기 원인을 풀지 못합니다. 정답의 근거: 덮어쓰기 = 소유권·레이어·편집 대상 규칙입니다.

<details><summary>종합 해설</summary>

정답: A. 덮어쓰기 = 소유권·레이어·편집 대상 규칙입니다.  
  
왜 그런가요?  
여러 팀이 서로의 작업을 덮어써서 재작업이 생기면 소유권 정의, 레이어 분리, 편집 대상 규칙으로 풉니다.  
  
기억 팁: 도마를 나누고 이름표를 붙인다.  
  
다시 볼 곳: 레슨 「측정된 병목에 맞는 기능 선택」 4단계 '덮어쓰기와 승인 지연 → 사람과 절차'

</details>

### Q-D3-228 · 3.8 · Intermediate · 분석 · doc-verified

Instancing cut load time by 60% in a 10-prop test scene. The lead wants to declare victory for the 50,000-prop factory. What does the lesson advise?

> 프롭 10개짜리 시험 씬에서 인스턴싱으로 로딩 시간이 60% 줄었습니다. 리드가 프롭 5만 개 공장에도 성공을 선언하려 합니다. 레슨의 조언은 무엇입니까?

- **A.** Remove instancing to be safe / 안전하게 인스턴싱 제거
  - [오답 · 함정: 과잉 반응] 측정 없이 되돌리는 것도 근거가 없습니다. 정답의 근거: 작은 씬 결과는 대표 씬에서 확인합니다.
- **B.** Declare success; small tests generalize / 성공 선언, 작은 시험은 일반화됨
  - [오답 · 함정: 일반화] 작은 씬 결과를 일반화하는 것은 흔한 실수입니다. 정답의 근거: 작은 씬 결과는 대표 씬에서 확인합니다.
- **C.** Re-measure on a representative scene / 대표 씬에서 다시 측정 ✅
  - [정답] 작은 테스트 씬에서의 개선이 실제 씬에서도 나타난다는 보장은 없으므로 실제 규모와 비슷한 대표 씬에서 다시 측정합니다.
- **D.** Test on an even smaller scene / 더 작은 씬에서 시험
  - [오답 · 함정: 역방향] 규모가 작을수록 대표성이 떨어집니다. 정답의 근거: 작은 씬 결과는 대표 씬에서 확인합니다.

<details><summary>종합 해설</summary>

정답: C. 작은 씬 결과는 대표 씬에서 확인합니다.  
  
왜 그런가요?  
변경 후에는 대표성 있는 씬(실제 규모와 비슷한 씬)에서 다시 측정해 효과를 확인합니다. 작은 테스트 씬에서의 개선이 실제 씬에서도 나타난다는 보장은 없습니다.  
  
기억 팁: 실전 크기로 재검사.  
  
다시 볼 곳: 레슨 「측정된 병목에 맞는 기능 선택」 6단계 '대표 씬에서 다시 측정', 핵심 먼저: 3줄 요약

</details>

### Q-D3-229 · 3.8 · Intermediate · 적용 · doc-verified

A reviewer only needs one robot cell out of a giant factory but must open the whole stage. Which combination targets this?

> 리뷰어가 거대한 공장에서 로봇 셀 하나만 보면 되는데 전체 스테이지를 열어야 합니다. 이를 겨냥한 조합은 무엇입니까?

- **A.** A new review approval chain / 새 리뷰 승인 체계
  - [오답 · 함정: 프로세스] 로딩 범위 문제입니다. 정답의 근거: 필요한 부분만 = LoadNone + 선택 로드입니다.
- **B.** Instancing every unique robot / 모든 고유 로봇을 인스턴싱
  - [오답 · 함정: 엉뚱한 기능] 고유 물체는 인스턴싱 대상이 아닙니다. 정답의 근거: 필요한 부분만 = LoadNone + 선택 로드입니다.
- **C.** LoadNone, then load that cell / LoadNone 후 셀만 로드 ✅
  - [정답] 페이로드 + 로드 정책(LoadNone 후 필요한 부분만 로드), 스테이지 population mask로 필요한 부분만 엽니다.
- **D.** A fix layer on the full stage / 전체 스테이지에 fix 레이어
  - [오답 · 함정: 레이어] 로딩량을 줄이지 않습니다. 정답의 근거: 필요한 부분만 = LoadNone + 선택 로드입니다.

<details><summary>종합 해설</summary>

정답: C. 필요한 부분만 = LoadNone + 선택 로드입니다.  
  
왜 그런가요?  
씬을 여는 데 오래 걸리고 메모리가 부족하면 페이로드 + 로드 정책(LoadNone 후 필요한 부분만 로드), 스테이지 population mask를 씁니다.  
  
기억 팁: 보는 방만 불 켜기.  
  
다시 볼 곳: 레슨 「측정된 병목에 맞는 기능 선택」 2단계 '열기가 느리고 메모리 부족 → 페이로드'

</details>

### Q-D3-230 · 3.8 · Intermediate · 분석 · doc-verified

A team listed four complaints: slow opening, duplicated props eating memory, teams overwriting each other, and late approvals. How many different kinds of solution are needed?

> 팀이 네 가지 불만을 냈습니다: 느린 열기, 중복 프롭의 메모리 소모, 팀 간 덮어쓰기, 늦은 승인. 서로 다른 해결책이 몇 종류 필요합니까?

- **A.** Four, one matched to each / 네 가지, 병목마다 하나씩 ✅
  - [정답] 병목마다 맞는 해결책이 다릅니다: 페이로드, 인스턴싱, 소유권 규칙, 프로세스 정비.
- **B.** One: payloads fix all four / 하나, 페이로드로 모두 해결
  - [오답 · 함정: 만능] 페이로드는 로딩 병목에만 맞습니다. 정답의 근거: 병목마다 해결책이 다릅니다.
- **C.** Two: payloads and instancing / 둘, 페이로드와 인스턴싱
  - [오답 · 함정: 기술만] 덮어쓰기와 승인은 기술 기능으로 풀리지 않습니다. 정답의 근거: 병목마다 해결책이 다릅니다.
- **D.** None until hardware is upgraded / 장비 교체 전에는 없음
  - [오답 · 함정: 장비] 원인별 해결책이 있습니다. 정답의 근거: 병목마다 해결책이 다릅니다.

<details><summary>종합 해설</summary>

정답: A. 병목마다 해결책이 다릅니다.  
  
왜 그런가요?  
병목마다 맞는 해결책이 다릅니다: 페이로드, 인스턴싱, 소유권 규칙, 프로세스 정비.  
  
기억 팁: 증상 넷, 처방 넷.  
  
다시 볼 곳: 레슨 「측정된 병목에 맞는 기능 선택」 핵심 먼저: 3줄 요약

</details>

### Q-D3-231 · 3.8 · Intermediate · 적용 · doc-verified

A forest scene needs two million identical pebbles. Which representation fits best?

> 숲 씬에 똑같은 자갈 200만 개가 필요합니다. 어떤 표현이 가장 알맞습니까?

- **A.** A PointInstancer / PointInstancer 사용 ✅
  - [정답] 매우 많은 단순 복제는 PointInstancer가 알맞습니다. 대량의 복제를 배열 데이터로 표현합니다.
- **B.** Two million payloads / 자갈 수만큼 페이로드 200만 개
  - [오답 · 함정: 페이로드] 개별 페이로드는 대량 복제에 너무 무겁습니다. 정답의 근거: 초대량 단순 복제 = PointInstancer입니다.
- **C.** One layer per pebble / 자갈마다 레이어 하나
  - [오답 · 함정: 레이어] 레이어를 늘리면 오히려 무거워집니다. 정답의 근거: 초대량 단순 복제 = PointInstancer입니다.
- **D.** Ownership rules only / 소유권 규칙만 정의
  - [오답 · 함정: 덮어쓰기용] 복제 표현 문제를 풀지 못합니다. 정답의 근거: 초대량 단순 복제 = PointInstancer입니다.

<details><summary>종합 해설</summary>

정답: A. 초대량 단순 복제 = PointInstancer입니다.  
  
왜 그런가요?  
같은 물체가 수천 개 반복되면 인스턴싱을 씁니다. 매우 많은 단순 복제는 PointInstancer가 알맞습니다.  
  
기억 팁: 점 배열로 뿌리기.  
  
다시 볼 곳: 레슨 「측정된 병목에 맞는 기능 선택」 3단계 '같은 물체 수천 개 → 인스턴싱'

</details>

### Q-D3-232 · 3.8 · Intermediate · 분석 · doc-verified

A studio enabled payloads, instancing, and masks everywhere but never measured. Load times didn't improve. What went wrong?

> 스튜디오가 측정 없이 페이로드·인스턴싱·마스크를 모두 켰는데 로딩 시간이 나아지지 않았습니다. 무엇이 잘못됐습니까?

- **A.** Too few features were enabled / 켠 기능이 너무 적었다
  - [오답 · 함정: 더 많이] 기능을 늘리는 것이 답이 아닙니다. 정답의 근거: 측정 → 처방 순서를 지킵니다.
- **B.** Features came before measurement / 측정보다 기능을 먼저 적용 ✅
  - [정답] 측정 없이 기능부터 적용하는 것은 흔한 실수입니다. 먼저 측정해서 병목이 어디인지 확인해야 합니다.
- **C.** USD has no performance features / USD에는 성능 기능이 없다
  - [오답 · 함정: 부정] 기능은 있지만 병목에 맞아야 합니다. 정답의 근거: 측정 → 처방 순서를 지킵니다.
- **D.** Load time can never be improved / 로딩 시간은 절대 개선되지 않는다
  - [오답 · 함정: 포기] 맞는 해결책이면 개선됩니다. 정답의 근거: 측정 → 처방 순서를 지킵니다.

<details><summary>종합 해설</summary>

정답: B. 측정 → 처방 순서를 지킵니다.  
  
왜 그런가요?  
먼저 측정해서 병목이 어디인지(로딩, 반복 메모리, 덮어쓰기, 사람·프로세스) 확인합니다. 'USD 기능을 쓰면 빨라진다'는 막연한 기대 대신, 먼저 병목을 측정하고 그에 맞는 기능을 고르는 것이 핵심입니다.  
  
기억 팁: 검사 없이 약부터 = 실패.  
  
다시 볼 곳: 레슨 「측정된 병목에 맞는 기능 선택」 1단계 '측정이 먼저', 핵심 먼저: 3줄 요약

</details>

### Q-D3-233 · 3.8 · Beginner · 이해 · doc-verified

In an exam option, 'the bottleneck is human review' appears. What does bottleneck mean here?

> 시험 선택지에 'the bottleneck is human review'가 나옵니다. 여기서 bottleneck은 무슨 뜻입니까?

- **A.** The fastest step in the pipeline / 파이프라인에서 가장 빠른 단계
  - [오답 · 함정: 반대] 가장 느린 지점입니다. 정답의 근거: bottleneck = 가장 느린 지점입니다.
- **B.** A broken bottle prim in the scene / 씬 안의 깨진 병 프림
  - [오답 · 함정: 직역] 물체를 뜻하지 않습니다. 정답의 근거: bottleneck = 가장 느린 지점입니다.
- **C.** The point slowing everything most / 전체를 가장 느리게 만드는 지점 ✅
  - [정답] bottleneck은 병목, 즉 전체를 가장 느리게 만드는 지점입니다. 사람·프로세스가 병목이면 해결책도 프로세스입니다.
- **D.** A file that failed to load / 로드에 실패한 파일 하나
  - [오답 · 함정: 오해] 실패한 파일을 뜻하지 않습니다. 정답의 근거: bottleneck = 가장 느린 지점입니다.

<details><summary>종합 해설</summary>

정답: C. bottleneck = 가장 느린 지점입니다.  
  
왜 그런가요?  
bottleneck은 병목(가장 느리게 만드는 지점)입니다. 병목이 '사람/프로세스'에 있으면 해결책도 프로세스입니다.  
  
기억 팁: 병 목처럼 좁은 곳.  
  
다시 볼 곳: 레슨 「측정된 병목에 맞는 기능 선택」 5단계 '병목이 사람이면 해결책도 프로세스', 시험 영어

</details>

### Q-D3-234 · 3.8 · Advanced · 분석 · 심화 · code-verified

A warehouse stage references one shelf asset 100 times as instanceable prims. What does this code print?

> 창고 스테이지가 선반 에셋 하나를 instanceable 프림으로 100번 레퍼런스합니다. 다음 코드는 무엇을 출력합니까?

```python
import tempfile, os
from pxr import Usd, UsdGeom
d = tempfile.mkdtemp()
shelf = Usd.Stage.CreateNew(os.path.join(d, "shelf.usda"))
shelf.SetDefaultPrim(UsdGeom.Xform.Define(shelf, "/Shelf").GetPrim())
UsdGeom.Cube.Define(shelf, "/Shelf/Board"); shelf.Save()
depot = Usd.Stage.CreateInMemory()
for i in range(100):
    rack = depot.DefinePrim(f"/Depot/Rack_{i:03d}")
    rack.GetReferences().AddReference(os.path.join(d, "shelf.usda"))
    rack.SetInstanceable(True)
print(len(depot.GetPrototypes()), sum(1 for p in depot.Traverse() if p.IsInstance()))
```

- **A.** 1 100 ✅
  - [정답] 같은 에셋을 instanceable로 100번 쓰면 프로토타입은 1개만 공유되고 인스턴스는 100개입니다.
- **B.** 100 100
  - [오답 · 함정: 복제 착각] 인스턴싱은 프로토타입을 공유합니다. 정답의 근거: 반복 물체는 프로토타입 하나를 공유합니다.
- **C.** 1 1
  - [오답 · 함정: 인스턴스 착각] 인스턴스 프림은 100개 그대로 있습니다. 정답의 근거: 반복 물체는 프로토타입 하나를 공유합니다.
- **D.** 0 100
  - [오답 · 함정: 프로토타입 없음] 인스턴스가 있으면 공유 프로토타입이 생깁니다.

<details><summary>종합 해설</summary>

정답: A. 반복 물체는 프로토타입 하나를 공유합니다.  
  
왜 그런가요?  
같은 물체(선반, 로봇, 부품)가 수천 개 반복되어 메모리·씬 그래프가 비대하면 인스턴싱(instanceable 레퍼런스)을 씁니다.  
  
기억 팁: 원본 하나, 도장 백 번.  
  
다시 볼 곳: 레슨 「측정된 병목에 맞는 기능 선택」 3단계 '같은 물체 수천 개 → 인스턴싱'

</details>

### Q-D3-235 · 3.8 · Advanced · 분석 · 심화 · code-verified

A reviewer opens a cell with LoadNone and loads only Robot_1. What does this code print?

> 리뷰어가 LoadNone으로 셀을 열고 Robot_1만 로드합니다. 다음 코드는 무엇을 출력합니까?

```python
import tempfile, os
from pxr import Usd, UsdGeom
d = tempfile.mkdtemp()
part = Usd.Stage.CreateNew(os.path.join(d, "arm.usda"))
part.SetDefaultPrim(UsdGeom.Xform.Define(part, "/Arm").GetPrim()); UsdGeom.Cube.Define(part, "/Arm/Link"); part.Save()
cell = Usd.Stage.CreateNew(os.path.join(d, "cell.usda"))
for i in range(3):
    cell.DefinePrim(f"/Cell/Robot_{i}").GetPayloads().AddPayload("./arm.usda")
cell.Save()
review = Usd.Stage.Open(os.path.join(d, "cell.usda"), Usd.Stage.LoadNone)
review.Load("/Cell/Robot_1")
print(review.GetPrimAtPath("/Cell/Robot_0").IsLoaded(), review.GetPrimAtPath("/Cell/Robot_1/Link").IsValid(), review.GetPrimAtPath("/Cell/Robot_0/Link").IsValid())
```

- **A.** False True True
  - [오답 · 함정: 자식 착각] 언로드된 Robot_0의 자식은 구성되지 않습니다.
- **B.** True True True
  - [오답 · 함정: 전체 로드] LoadNone은 페이로드를 불러오지 않습니다. 정답의 근거: LoadNone 후 필요한 부분만 로드합니다.
- **C.** False False False
  - [오답 · 함정: 로드 무시] Load로 지정한 Robot_1은 내용이 생깁니다.
- **D.** False True False ✅
  - [정답] LoadNone으로 열면 페이로드가 모두 언로드되고, Load로 지정한 Robot_1의 내용만 생깁니다. Robot_0은 언로드 상태라 자식이 없습니다.

<details><summary>종합 해설</summary>

정답: D. LoadNone 후 필요한 부분만 로드합니다.  
  
왜 그런가요?  
씬을 여는 데 오래 걸리고 메모리가 부족하면 페이로드 + 로드 정책(LoadNone 후 필요한 부분만 로드), 스테이지 population mask를 씁니다.  
  
기억 팁: 필요한 방만 불 켠다.  
  
다시 볼 곳: 레슨 「측정된 병목에 맞는 기능 선택」 2단계 '열기가 느리고 메모리 부족 → 페이로드'

</details>

### Q-D3-236 · 3.8 · Advanced · 분석 · 심화 · code-verified

A layout artist opens a 300-bay warehouse with a population mask on one bay. What does this code print?

> 레이아웃 아티스트가 300개 구역 창고를 한 구역만 담은 population mask로 엽니다. 다음 코드는 무엇을 출력합니까?

```python
import tempfile, os
from pxr import Usd
d = tempfile.mkdtemp()
site = Usd.Stage.CreateNew(os.path.join(d, "site.usda"))
for i in range(300):
    site.DefinePrim(f"/Site/Bay_{i:03d}")
site.Save()
focus = Usd.Stage.OpenMasked(os.path.join(d, "site.usda"), Usd.StagePopulationMask().Add("/Site/Bay_007"))
print(focus.GetPrimAtPath("/Site/Bay_007").IsValid(), focus.GetPrimAtPath("/Site/Bay_008").IsValid())
```

- **A.** True True
  - [오답 · 함정: 마스크 무시] 마스크 밖 경로는 스테이지에 구성되지 않습니다. 정답의 근거: population mask는 불러올 경로를 제한합니다.
- **B.** True False ✅
  - [정답] population mask는 스테이지에 불러올 경로를 제한하므로 마스크에 넣은 Bay_007만 구성되고 Bay_008은 없습니다.
- **C.** False False
  - [오답 · 함정: 전부 제외] 마스크에 넣은 경로는 구성됩니다. 정답의 근거: population mask는 불러올 경로를 제한합니다.
- **D.** False True
  - [오답 · 함정: 반대] 마스크가 지정한 구역만 남습니다. 정답의 근거: population mask는 불러올 경로를 제한합니다.

<details><summary>종합 해설</summary>

정답: B. population mask는 불러올 경로를 제한합니다.  
  
왜 그런가요?  
population mask는 스테이지에 불러올 경로를 제한하는 마스크입니다. 씬을 여는 데 오래 걸리고 메모리가 부족하면 스테이지 population mask를 씁니다.  
  
기억 팁: 보는 구역만 펼친다.  
  
다시 볼 곳: 레슨 「측정된 병목에 맞는 기능 선택」 2단계 '열기가 느리고 메모리 부족 → 페이로드', 시험 영어

</details>

### Q-D3-237 · 3.8 · Advanced · 분석 · doc-verified

Measurements show: opening takes 4 minutes mostly loading unseen robots; memory is fine; approvals wait 3 days. Which plan matches the measured bottlenecks?

> 측정 결과: 열기에 4분이 걸리며 대부분 보이지 않는 로봇 로딩, 메모리는 괜찮음, 승인은 3일 대기. 측정된 병목에 맞는 계획은 무엇입니까?

- **A.** Payloads for approvals, too / 승인 문제도 페이로드로 해결
  - [오답 · 함정: 기술 만능] 프로세스 병목은 프로세스로 풉니다. 정답의 근거: 측정된 병목마다 맞는 처방입니다.
- **B.** Instancing everything; nothing else / 모두 인스턴싱, 그 밖엔 없음
  - [오답 · 함정: 엉뚱한 처방] 반복 메모리는 측정상 문제가 아니며 승인 지연도 남습니다.
- **C.** Payload+LoadNone; fix review process / 페이로드·로드 정책·절차 정비 ✅
  - [정답] 로딩 병목에는 페이로드와 로드 정책을, 승인 지연에는 리뷰 절차 정비를 씁니다. 메모리는 문제가 없으므로 인스턴싱은 우선순위가 아닙니다.
- **D.** Ownership rules for loading / 로딩 문제에 소유권 규칙 적용
  - [오답 · 함정: 엉뚱한 처방] 소유권 규칙은 덮어쓰기 해결책입니다. 정답의 근거: 측정된 병목마다 맞는 처방입니다.

<details><summary>종합 해설</summary>

정답: C. 측정된 병목마다 맞는 처방입니다.  
  
왜 그런가요?  
병목마다 맞는 해결책이 다릅니다: 페이로드, 인스턴싱, 소유권 규칙, 프로세스 정비. 승인 대기열이 느린 문제는 레퍼런스를 페이로드로 바꾼다고 해결되지 않습니다.  
  
기억 팁: 증상별 처방, 그리고 재검사.  
  
다시 볼 곳: 레슨 「측정된 병목에 맞는 기능 선택」 5단계 '병목이 사람이면 해결책도 프로세스', 핵심 먼저: 3줄 요약

</details>

## D4 (165문항)

### Q-D4-070 · 4.1 · Beginner · 이해 · doc-verified

A champion pitches OpenUSD to leadership by reading out a list of features. What does the lesson say to do instead?

> 도입 추진자가 기능 목록을 읽어 주며 경영진에게 OpenUSD를 제안합니다. 레슨은 대신 무엇을 하라고 합니까?

- **A.** Promise it makes everything faster / 모든 것이 빨라진다고 약속
  - [오답 · 함정: 과장] 무조건 빨라진다는 단정은 흔한 실수입니다. 정답의 근거: 기능이 아니라 이해관계자별 결과로 말합니다.
- **B.** Read the list more slowly / 목록을 더 천천히 읽기
  - [오답 · 함정: 전달 속도] 속도가 아니라 내용이 문제입니다. 정답의 근거: 기능이 아니라 이해관계자별 결과로 말합니다.
- **C.** Show only the file format specs / 파일 포맷 사양만 보여 주기
  - [오답 · 함정: 기술 세부] 사양은 결과를 말해 주지 않습니다. 정답의 근거: 기능이 아니라 이해관계자별 결과로 말합니다.
- **D.** Say who gets which visible result / 누구에게 생길 결과로 ✅
  - [정답] 도입을 제안할 때는 기능 목록이 아니라 누구에게 어떤 관찰 가능한 결과가 생기는가로 설명해야 합니다.

<details><summary>종합 해설</summary>

정답: D. 기능이 아니라 이해관계자별 결과로 말합니다.  
  
왜 그런가요?  
효과는 기능이 아니라 이해관계자별 관찰 가능한 결과로 말합니다. OpenUSD 도입을 제안할 때는 '기능 목록'이 아니라 '누구에게 어떤 관찰 가능한 결과가 생기는가'로 설명해야 합니다.  
  
기억 팁: 77kWh 대신 주유비.  
  
다시 볼 곳: 레슨 「이해관계자 가치」 1단계 '기능이 아니라 결과로', 핵심 먼저: 3줄 요약

</details>

### Q-D4-071 · 4.1 · Beginner · 기억 · doc-verified

Which benefit statement is aimed at engineers?

> 다음 중 엔지니어를 겨냥한 효과 문장은 무엇입니까?

- **A.** Less dependence on a single vendor / 특정 벤더 종속 감소
  - [오답 · 함정: 관리자용] 벤더 종속 감소는 관리자에게 맞는 결과입니다. 정답의 근거: 엔지니어 = 덮어쓰기 충돌 감소입니다.
- **B.** Fewer overwrite conflicts / 덮어쓰기 충돌 감소 ✅
  - [정답] 레이어 기반 비파괴 편집은 여러 엔지니어가 동시에 작업해도 덮어쓰기 충돌이 줄어드는 결과로 말합니다.
- **C.** Memory savings for repeated equipment / 반복 설비의 메모리 절감
  - [오답 · 함정: 시뮬레이션용] 시뮬레이션 담당에게 맞는 결과입니다. 정답의 근거: 엔지니어 = 덮어쓰기 충돌 감소입니다.
- **D.** Fewer conversion steps between tools / 툴 간 변환 단계 감소
  - [오답 · 함정: 파이프라인용] 파이프라인 담당에게 맞는 결과입니다. 정답의 근거: 엔지니어 = 덮어쓰기 충돌 감소입니다.

<details><summary>종합 해설</summary>

정답: B. 엔지니어 = 덮어쓰기 충돌 감소입니다.  
  
왜 그런가요?  
레이어 기반 비파괴 편집은 여러 엔지니어가 동시에 작업해도 덮어쓰기 충돌이 줄어드는 결과(엔지니어)로 말합니다.  
  
기억 팁: 엔지니어는 충돌을 싫어한다.  
  
다시 볼 곳: 레슨 「이해관계자 가치」 2단계 '엔지니어와 시뮬레이션 담당'

</details>

### Q-D4-072 · 4.1 · Beginner · 기억 · doc-verified

For a manager, which outcome of standards-based data does the lesson highlight?

> 관리자에게 레슨이 강조하는 표준 기반 데이터의 결과는 무엇입니까?

- **A.** Reduced vendor lock-in / 특정 벤더 종속 감소 ✅
  - [정답] 표준 기반 데이터는 특정 벤더 종속 감소(관리자)로 말합니다. 관리자 = 벤더 종속 감소입니다.
- **B.** Fewer overwrite conflicts / 덮어쓰기 충돌 감소
  - [오답 · 함정: 엔지니어용] 엔지니어에게 맞는 결과입니다. 정답의 근거: 관리자 = 벤더 종속 감소입니다.
- **C.** Lower memory for repeats / 반복 배치 메모리 절감
  - [오답 · 함정: 시뮬레이션용] 시뮬레이션 담당에게 맞는 결과입니다. 정답의 근거: 관리자 = 벤더 종속 감소입니다.
- **D.** Fewer tool conversions / 툴 간 변환 감소
  - [오답 · 함정: 파이프라인용] 파이프라인 담당에게 맞는 결과입니다. 정답의 근거: 관리자 = 벤더 종속 감소입니다.

<details><summary>종합 해설</summary>

정답: A. 관리자 = 벤더 종속 감소입니다.  
  
왜 그런가요?  
표준 기반 데이터는 특정 벤더 종속 감소(관리자)로 말합니다. 듣는 사람(이해관계자)마다 관심 있는 결과가 다릅니다.  
  
기억 팁: 관리자는 묶이는 걸 싫어한다.  
  
다시 볼 곳: 레슨 「이해관계자 가치」 1단계 '기능이 아니라 결과로', 3단계 '파이프라인 담당과 관리자'

</details>

### Q-D4-073 · 4.1 · Beginner · 기억 · doc-verified

'We converted 1,000 USD files this quarter.' What kind of metric is this?

> '이번 분기에 USD 파일 1,000개를 변환했다.' 이것은 어떤 종류의 지표입니까?

- **A.** An activity metric / 활동 지표 ✅
  - [정답] 'USD 파일 1,000개 변환' 같은 활동 지표는 결과(outcome)가 아닙니다.
- **B.** An outcome metric / 결과 지표
  - [오답 · 함정: 결과 혼동] 작업량은 개선된 결과가 아닙니다. 정답의 근거: 작업량은 활동 지표입니다.
- **C.** A proven ROI figure / 입증된 투자 수익
  - [오답 · 함정: 과장] 작업량은 수익을 증명하지 않습니다. 정답의 근거: 작업량은 활동 지표입니다.
- **D.** A risk assumption / 위험 가정
  - [오답 · 함정: 가정 혼동] 가정이 아니라 수행한 작업량입니다. 정답의 근거: 작업량은 활동 지표입니다.

<details><summary>종합 해설</summary>

정답: A. 작업량은 활동 지표입니다.  
  
왜 그런가요?  
'USD 파일 1,000개 변환', '직원 30명 교육 완료' 같은 활동 지표는 결과(outcome)가 아닙니다. activity metric은 활동 지표(변환 파일 수, 교육 인원 등)입니다.  
  
기억 팁: 얼마나 했나 ≠ 무엇이 나아졌나.  
  
다시 볼 곳: 레슨 「이해관계자 가치」 5단계 '효과는 검증할 가설', 시험 영어

</details>

### Q-D4-074 · 4.1 · Beginner · 이해 · doc-verified

Should an adoption proposal present its benefits as proven facts?

> 도입 제안서는 효과를 증명된 사실로 제시해야 합니까?

- **A.** Yes, if a vendor said so / 벤더가 말했다면 그렇다
  - [오답 · 함정: 권위] 벤더 주장도 검증이 필요합니다. 정답의 근거: 효과는 검증할 가설입니다.
- **B.** Yes; doubts weaken the pitch / 그렇다, 의심은 설득을 약화
  - [오답 · 함정: 과장] 가정을 숨기면 신뢰를 잃습니다. 정답의 근거: 효과는 검증할 가설입니다.
- **C.** No; as hypotheses to be tested / 아니다, 검증할 가설로 ✅
  - [정답] 도입 효과는 증명된 사실이 아니라 검증할 가설입니다. 측정 목표·범위·가정을 갖춘 형태로 제안합니다.
- **D.** Only for small companies / 작은 회사에만 해당
  - [오답 · 함정: 규모] 규모와 관계없이 가설입니다. 정답의 근거: 효과는 검증할 가설입니다.

<details><summary>종합 해설</summary>

정답: C. 효과는 검증할 가설입니다.  
  
왜 그런가요?  
도입 효과는 '증명된 사실'이 아니라 '검증할 가설'입니다. "파일럿 프로젝트에서 핸드오프 시간을 X% 줄일 수 있는지 확인한다"처럼 테스트 가능한 형태로 제안합니다.  
  
기억 팁: 약속 말고 실험 계획.  
  
다시 볼 곳: 레슨 「이해관계자 가치」 5단계 '효과는 검증할 가설'

</details>

### Q-D4-075 · 4.1 · Beginner · 이해 · doc-verified

In the electric-car analogy, why does '77 kWh battery' fail to persuade parents?

> 전기차 비유에서 '배터리 77kWh'가 부모님을 설득하지 못하는 이유는 무엇입니까?

- **A.** Batteries are illegal / 배터리는 불법이다
  - [오답 · 함정: 무관] 비유의 요점이 아닙니다. 정답의 근거: 듣는 사람의 결과와 전제를 말합니다.
- **B.** The number is too small / 숫자가 너무 작다
  - [오답 · 함정: 숫자] 크기가 아니라 관점이 문제입니다. 정답의 근거: 듣는 사람의 결과와 전제를 말합니다.
- **C.** Parents dislike all cars / 부모님은 차를 싫어한다
  - [오답 · 함정: 무관] 비유의 요점이 아닙니다. 정답의 근거: 듣는 사람의 결과와 전제를 말합니다.
- **D.** Feature, not their result / 그들의 결과가 아님 ✅
  - [정답] 듣는 사람에게 생기는 결과와 전제(주유비 15만 원 → 5만 원, 충전기 설치 가정)를 말해야 설득됩니다.

<details><summary>종합 해설</summary>

정답: D. 듣는 사람의 결과와 전제를 말합니다.  
  
왜 그런가요?  
부모님께 전기차를 권할 때 '배터리 용량 77kWh'라고 말하면 와닿지 않습니다. '한 달 주유비가 15만 원에서 5만 원으로 준다(집에 충전기를 단다는 가정)'처럼 듣는 사람에게 생기는 결과와 전제를 말해야 설득됩니다.  
  
기억 팁: 사양 말고 지갑 이야기.  
  
다시 볼 곳: 레슨 「이해관계자 가치」 쉬운 비유: 전기차를 권할 때

</details>

### Q-D4-076 · 4.1 · Beginner · 기억 · doc-verified

In adoption discussions, who counts as a 'stakeholder'?

> 도입 논의에서 'stakeholder'에 해당하는 사람은 누구입니까?

- **A.** Only external customers / 외부 고객만
  - [오답 · 함정: 범위 축소] 내부 구성원도 포함됩니다. 정답의 근거: stakeholder = 영향받거나 결정하는 사람들입니다.
- **B.** Only the company's shareholders / 회사 주주만
  - [오답 · 함정: 직역] 주주만 뜻하지 않습니다. 정답의 근거: stakeholder = 영향받거나 결정하는 사람들입니다.
- **C.** Only the USD file authors / USD 파일 작성자만
  - [오답 · 함정: 범위 축소] 관리자 등도 포함됩니다. 정답의 근거: stakeholder = 영향받거나 결정하는 사람들입니다.
- **D.** Everyone affected by it / 영향받는 모든 사람 ✅
  - [정답] stakeholder는 이해관계자(엔지니어, 관리자 등)로, 도입에 영향을 받거나 결정하는 사람입니다.

<details><summary>종합 해설</summary>

정답: D. stakeholder = 영향받거나 결정하는 사람들입니다.  
  
왜 그런가요?  
stakeholder는 이해관계자(엔지니어, 관리자 등)입니다. 듣는 사람(이해관계자)마다 관심 있는 결과가 다릅니다.  
  
기억 팁: 이해가 걸린 모든 사람.  
  
다시 볼 곳: 레슨 「이해관계자 가치」 1단계 '기능이 아니라 결과로', 시험 영어

</details>

### Q-D4-077 · 4.1 · Beginner · 기억 · doc-verified

Which benefit statement best fits a pipeline lead?

> 파이프라인 담당에게 가장 맞는 효과 문장은 무엇입니까?

- **A.** Less vendor dependence / 벤더 종속 감소
  - [오답 · 함정: 관리자용] 관리자에게 맞는 결과입니다. 정답의 근거: 파이프라인 = 변환·재작업 감소입니다.
- **B.** Fewer conversions, rework / 변환 단계와 재작업 감소 ✅
  - [정답] 공통 씬 기술은 툴 간 변환 단계와 재작업 감소(파이프라인 담당)로 말합니다.
- **C.** Memory saved on repeats / 반복 배치 메모리 절감
  - [오답 · 함정: 시뮬레이션용] 시뮬레이션 담당에게 맞는 결과입니다. 정답의 근거: 파이프라인 = 변환·재작업 감소입니다.
- **D.** Fewer overwrite clashes / 덮어쓰기 충돌 감소
  - [오답 · 함정: 엔지니어용] 엔지니어에게 맞는 결과입니다. 정답의 근거: 파이프라인 = 변환·재작업 감소입니다.

<details><summary>종합 해설</summary>

정답: B. 파이프라인 = 변환·재작업 감소입니다.  
  
왜 그런가요?  
공통 씬 기술은 툴 간 변환 단계와 재작업 감소(파이프라인 담당)로 말합니다.  
  
기억 팁: 파이프라인은 변환을 싫어한다.  
  
다시 볼 곳: 레슨 「이해관계자 가치」 3단계 '파이프라인 담당과 관리자'

</details>

### Q-D4-078 · 4.1 · Intermediate · 적용 · doc-verified

A simulation lead manages a plant with 400 identical robot cells. Which benefit statement speaks to them?

> 시뮬레이션 담당이 똑같은 로봇 셀 400개가 있는 공장을 관리합니다. 그에게 와닿는 효과 문장은 무엇입니까?

- **A.** Reduced lock-in to one vendor / 한 벤더 종속 감소
  - [오답 · 함정: 관리자용] 관리자에게 맞는 결과입니다. 정답의 근거: 반복 설비 = 메모리 절감과 일괄 업데이트입니다.
- **B.** USD supports many file formats / USD는 여러 파일 포맷을 지원
  - [오답 · 함정: 기능 나열] 기능이지 결과가 아닙니다. 정답의 근거: 반복 설비 = 메모리 절감과 일괄 업데이트입니다.
- **C.** Less memory, one-shot updates / 메모리 절감·일괄 업데이트 ✅
  - [정답] 레퍼런스/인스턴싱은 동일 설비 반복 배치 시 메모리 절감과 일괄 업데이트(시뮬레이션 담당)로 말합니다.
- **D.** We trained 30 people on USD / 직원 30명에게 USD 교육
  - [오답 · 함정: 활동 지표] 활동 지표는 결과가 아닙니다. 정답의 근거: 반복 설비 = 메모리 절감과 일괄 업데이트입니다.

<details><summary>종합 해설</summary>

정답: C. 반복 설비 = 메모리 절감과 일괄 업데이트입니다.  
  
왜 그런가요?  
레퍼런스/인스턴싱은 동일 설비 반복 배치 시 메모리 절감과 일괄 업데이트(시뮬레이션 담당)로 말합니다.  
  
기억 팁: 같은 셀 400개 = 인스턴싱 이야기.  
  
다시 볼 곳: 레슨 「이해관계자 가치」 2단계 '엔지니어와 시뮬레이션 담당'

</details>

### Q-D4-079 · 4.1 · Intermediate · 분석 · doc-verified

A proposal says 'USD will cut handoff time by 40%' with no mention of tool support, training, or converters. What is missing?

> 제안서에 'USD가 핸드오프 시간을 40% 줄인다'고만 있고 툴 지원, 교육, 변환기 언급이 없습니다. 무엇이 빠졌습니까?

- **A.** A bigger percentage target / 더 큰 백분율 목표
  - [오답 · 함정: 목표 과장] 목표를 키우면 더 과장됩니다. 정답의 근거: 전제와 남은 작업을 함께 적습니다.
- **B.** Premises and remaining work / 전제와 남은 통합 작업 ✅
  - [정답] 전제(툴 지원, 교육)와 남은 통합 작업(변환기, 검증 스크립트 등)을 빼면 과장된 약속이 됩니다.
- **C.** A longer list of features / 더 긴 기능 목록
  - [오답 · 함정: 기능 나열] 기능 목록은 결과 설명이 아닙니다. 정답의 근거: 전제와 남은 작업을 함께 적습니다.
- **D.** The logo of the USD project / USD 프로젝트 로고
  - [오답 · 함정: 무관] 신뢰와 관계없습니다. 정답의 근거: 전제와 남은 작업을 함께 적습니다.

<details><summary>종합 해설</summary>

정답: B. 전제와 남은 작업을 함께 적습니다.  
  
왜 그런가요?  
함께 적어야 할 것은 전제(각 툴이 필요한 기능을 지원하는가, 교육이 필요한가)와 남은 통합 작업(변환기, 검증 스크립트 등)입니다. 이것을 빼면 과장된 약속이 됩니다.  
  
기억 팁: 충전기 설치 가정을 빼면 과장.  
  
다시 볼 곳: 레슨 「이해관계자 가치」 4단계 '전제와 남은 작업도 함께'

</details>

### Q-D4-080 · 4.1 · Intermediate · 적용 · doc-verified

Which benefit sentence contains all three elements the lesson asks for?

> 다음 효과 문장 중 레슨이 요구하는 세 요소를 모두 갖춘 것은 무엇입니까?

- **A.** USD will make our team much faster / USD로 팀이 훨씬 빨라진다
  - [오답 · 함정: 단정] 목표·범위·가정이 모두 없습니다. 정답의 근거: 목표 + 범위 + 가정입니다.
- **B.** Rework 14→5, one line, if layers load / 재작업 14→5·1개 라인·가정 ✅
  - [정답] 좋은 효과 문장은 ① 측정 가능한 목표, ② 범위, ③ 가정을 함께 적습니다.
- **C.** We will convert 1,000 files this year / 올해 파일 1,000개를 변환한다
  - [오답 · 함정: 활동 지표] 활동 지표는 결과가 아닙니다. 정답의 근거: 목표 + 범위 + 가정입니다.
- **D.** Rework will drop across all sites / 모든 현장에서 재작업이 준다
  - [오답 · 함정: 범위 과장] 측정 목표와 가정이 없고 범위가 과합니다. 정답의 근거: 목표 + 범위 + 가정입니다.

<details><summary>종합 해설</summary>

정답: B. 목표 + 범위 + 가정입니다.  
  
왜 그런가요?  
효과를 약속할 때는 ① 측정 가능한 목표(예: 스프린트당 덮어쓰기 재작업 14건 → 5건), ② 범위(한 개 파일럿 라인), ③ 가정(예: 우리 시뮬레이션 도구가 팀별 레이어를 읽을 수 있다)을 함께 적습니다.  
  
기억 팁: 숫자·범위·조건.  
  
다시 볼 곳: 레슨 「이해관계자 가치」 6단계 '좋은 효과 문장의 세 요소'

</details>

### Q-D4-081 · 4.1 · Intermediate · 분석 · doc-verified

A quarterly report lists 'trained 30 staff' and 'converted 1,000 files' as the success of USD adoption. Why is this weak evidence?

> 분기 보고서가 '직원 30명 교육', '파일 1,000개 변환'을 USD 도입 성과로 내세웁니다. 왜 약한 증거입니까?

- **A.** Those are activities, not outcomes / 활동이지 결과가 아니다 ✅
  - [정답] 변환 파일 수, 교육 인원 같은 활동 지표는 결과가 아닙니다. 무엇이 개선됐는지 보여 줘야 합니다.
- **B.** The numbers are too large to trust / 숫자가 너무 커서 믿기 어렵다
  - [오답 · 함정: 숫자 크기] 크기가 아니라 지표 종류가 문제입니다. 정답의 근거: 성과는 결과 지표로 보여 줍니다.
- **C.** Training is never useful / 교육은 쓸모가 없다
  - [오답 · 함정: 부정] 교육은 전제일 수 있지만 결과는 아닙니다. 정답의 근거: 성과는 결과 지표로 보여 줍니다.
- **D.** File counts can't be measured / 파일 수는 셀 수 없다
  - [오답 · 함정: 측정 불가] 셀 수 있지만 결과가 아닙니다. 정답의 근거: 성과는 결과 지표로 보여 줍니다.

<details><summary>종합 해설</summary>

정답: A. 성과는 결과 지표로 보여 줍니다.  
  
왜 그런가요?  
'USD 파일 1,000개 변환', '직원 30명 교육 완료' 같은 활동 지표는 결과(outcome)가 아닙니다. activity metric은 활동 지표(변환 파일 수, 교육 인원 등)입니다.  
  
기억 팁: 한 일 ≠ 나아진 것.  
  
다시 볼 곳: 레슨 「이해관계자 가치」 5단계 '효과는 검증할 가설', 시험 영어

</details>

### Q-D4-082 · 4.1 · Intermediate · 적용 · doc-verified

Leadership asks for a low-risk way to test whether USD reduces handoff time. What form should the proposal take?

> 경영진이 USD가 핸드오프 시간을 줄이는지 위험 적게 시험할 방법을 묻습니다. 제안서는 어떤 형태여야 합니까?

- **A.** A slide deck of USD features / USD 기능 소개 슬라이드
  - [오답 · 함정: 기능 나열] 기능 목록은 시험 계획이 아닙니다. 정답의 근거: 작은 범위의 파일럿으로 가설을 시험합니다.
- **B.** Company-wide rollout on day one / 첫날부터 전사 도입
  - [오답 · 함정: 전면 도입] 가설 검증 없이 범위를 키우는 것입니다. 정답의 근거: 작은 범위의 파일럿으로 가설을 시험합니다.
- **C.** A pilot that tests a stated target / 목표를 시험하는 파일럿 ✅
  - [정답] "파일럿 프로젝트에서 핸드오프 시간을 X% 줄일 수 있는지 확인한다"처럼 테스트 가능한 형태로 제안합니다.
- **D.** A promise that it always works / 항상 효과가 있다는 약속
  - [오답 · 함정: 단정] 효과는 검증할 가설입니다. 정답의 근거: 작은 범위의 파일럿으로 가설을 시험합니다.

<details><summary>종합 해설</summary>

정답: C. 작은 범위의 파일럿으로 가설을 시험합니다.  
  
왜 그런가요?  
도입 효과는 '증명된 사실'이 아니라 '검증할 가설'입니다. "파일럿 프로젝트에서 핸드오프 시간을 X% 줄일 수 있는지 확인한다"처럼 테스트 가능한 형태로 제안합니다.  
  
기억 팁: 작게 시험하고 키운다.  
  
다시 볼 곳: 레슨 「이해관계자 가치」 5단계 '효과는 검증할 가설'

</details>

### Q-D4-083 · 4.1 · Intermediate · 분석 · doc-verified

A proposal states its assumption ('our sim tool reads team layers') and notes the target may change if it is false. Why does the lesson favor this?

> 제안서가 가정('우리 시뮬레이션 도구가 팀별 레이어를 읽는다')을 밝히고, 틀리면 목표가 바뀔 수 있다고 적었습니다. 레슨이 이를 선호하는 이유는 무엇입니까?

- **A.** It hides weak points from leaders / 약점을 경영진에게 숨긴다
  - [오답 · 함정: 반대] 오히려 드러내는 것입니다. 정답의 근거: 가정 공개가 신뢰를 만듭니다.
- **B.** It guarantees the target is met / 목표 달성을 보장한다
  - [오답 · 함정: 보장] 가정을 적는다고 보장되지 않습니다. 정답의 근거: 가정 공개가 신뢰를 만듭니다.
- **C.** It removes the need for a pilot / 파일럿이 필요 없어진다
  - [오답 · 함정: 검증 생략] 가정은 파일럿으로 확인합니다. 정답의 근거: 가정 공개가 신뢰를 만듭니다.
- **D.** Open assumptions build trust / 가정 공개가 신뢰를 만듦 ✅
  - [정답] 가정이 틀리면 목표도 달라질 수 있다는 점을 숨기지 않는 것이 신뢰를 만듭니다.

<details><summary>종합 해설</summary>

정답: D. 가정 공개가 신뢰를 만듭니다.  
  
왜 그런가요?  
③ 가정(예: 우리 시뮬레이션 도구가 팀별 레이어를 읽을 수 있다)을 함께 적습니다. 가정이 틀리면 목표도 달라질 수 있다는 점을 숨기지 않는 것이 신뢰를 만듭니다.  
  
기억 팁: 조건을 밝혀야 믿는다.  
  
다시 볼 곳: 레슨 「이해관계자 가치」 6단계 '좋은 효과 문장의 세 요소'

</details>

### Q-D4-084 · 4.1 · Intermediate · 적용 · doc-verified

The same OpenUSD rollout is being pitched separately to an engineer and to a CFO. How should the messages differ?

> 같은 OpenUSD 도입을 엔지니어와 CFO에게 따로 제안합니다. 메시지는 어떻게 달라야 합니까?

- **A.** Skip the CFO; only engineers decide / CFO는 생략, 엔지니어만 결정
  - [오답 · 함정: 청중 누락] 관리자도 이해관계자입니다. 정답의 근거: 청중별로 결과를 맞춥니다.
- **B.** Identical slides for both audiences / 두 청중에게 같은 슬라이드
  - [오답 · 함정: 획일화] 관심 결과가 다릅니다. 정답의 근거: 청중별로 결과를 맞춥니다.
- **C.** Technical specs for both of them / 둘 다에게 기술 사양
  - [오답 · 함정: 기능 나열] 사양은 결과가 아닙니다. 정답의 근거: 청중별로 결과를 맞춥니다.
- **D.** Each hears the outcome they care about / 각자 관심 있는 결과를 들려준다 ✅
  - [정답] 듣는 사람(이해관계자)마다 관심 있는 결과가 다르므로, 엔지니어에게는 충돌 감소, 관리자에게는 벤더 종속 감소처럼 맞춰 말합니다.

<details><summary>종합 해설</summary>

정답: D. 청중별로 결과를 맞춥니다.  
  
왜 그런가요?  
듣는 사람(이해관계자)마다 관심 있는 결과가 다릅니다. 레이어 기반 비파괴 편집은 덮어쓰기 충돌 감소(엔지니어), 표준 기반 데이터는 특정 벤더 종속 감소(관리자)로 말합니다.  
  
기억 팁: 같은 차, 다른 설명.  
  
다시 볼 곳: 레슨 「이해관계자 가치」 1단계 '기능이 아니라 결과로', 2단계 '엔지니어와 시뮬레이션 담당', 3단계 '파이프라인 담당과 관리자'

</details>

### Q-D4-085 · 4.1 · Intermediate · 분석 · doc-verified

Which statement is an observable outcome rather than a feature?

> 다음 중 기능이 아니라 관찰 가능한 결과에 해당하는 문장은 무엇입니까?

- **A.** Hydra can host several renderers / Hydra는 여러 렌더러를 연결
  - [오답 · 함정: 기능] 기능 설명입니다. 정답의 근거: 결과는 측정 가능한 변화입니다.
- **B.** USD supports layers and references / USD는 레이어와 레퍼런스를 지원
  - [오답 · 함정: 기능] 기능 설명입니다. 정답의 근거: 결과는 측정 가능한 변화입니다.
- **C.** USD has a binary crate file format / USD에는 바이너리 크레이트 포맷이 있음
  - [오답 · 함정: 기능] 기능 설명입니다. 정답의 근거: 결과는 측정 가능한 변화입니다.
- **D.** Rework fell from 14 to 5 / 덮어쓰기 재작업이 14건에서 5건으로 ✅
  - [정답] observable outcome은 관찰 가능한 결과입니다. 재작업 건수 감소는 측정 가능한 결과입니다.

<details><summary>종합 해설</summary>

정답: D. 결과는 측정 가능한 변화입니다.  
  
왜 그런가요?  
observable outcome은 관찰 가능한 결과입니다. 효과는 기능이 아니라 이해관계자별 관찰 가능한 결과로 말합니다.  
  
기억 팁: 무엇이 실제로 줄었나.  
  
다시 볼 곳: 레슨 「이해관계자 가치」 시험 영어, 핵심 먼저: 3줄 요약

</details>

### Q-D4-086 · 4.1 · Intermediate · 적용 · doc-verified

A pitch to the pipeline team claims savings but forgets that three converters and a validation script still need to be built. Which part of the lesson's guidance was ignored?

> 파이프라인팀 대상 제안이 절감 효과를 주장하지만 변환기 세 개와 검증 스크립트를 아직 만들어야 한다는 점을 빠뜨렸습니다. 레슨의 어떤 지침을 무시했습니까?

- **A.** List more USD features / USD 기능을 더 나열
  - [오답 · 함정: 기능 나열] 기능 나열은 지침이 아닙니다. 정답의 근거: 남은 작업을 빼면 과장입니다.
- **B.** Use bigger fonts on slides / 슬라이드 글자를 크게
  - [오답 · 함정: 형식] 형식 문제가 아닙니다. 정답의 근거: 남은 작업을 빼면 과장입니다.
- **C.** State the remaining work / 남은 통합 작업을 적기 ✅
  - [정답] 남은 통합 작업(변환기, 검증 스크립트 등)을 빼면 과장된 약속이 됩니다.
- **D.** Avoid mentioning any numbers / 숫자 언급을 피하기
  - [오답 · 함정: 반대] 측정 가능한 목표가 필요합니다. 정답의 근거: 남은 작업을 빼면 과장입니다.

<details><summary>종합 해설</summary>

정답: C. 남은 작업을 빼면 과장입니다.  
  
왜 그런가요?  
함께 적어야 할 것은 전제(각 툴이 필요한 기능을 지원하는가, 교육이 필요한가)와 남은 통합 작업(변환기, 검증 스크립트 등)입니다. 이것을 빼면 과장된 약속이 됩니다.  
  
기억 팁: 아직 할 일도 적는다.  
  
다시 볼 곳: 레슨 「이해관계자 가치」 4단계 '전제와 남은 작업도 함께'

</details>

### Q-D4-087 · 4.1 · Advanced · 분석 · doc-verified

Rewrite check: 'USD makes simulation faster.' Which revision best follows the lesson?

> 고쳐 쓰기 점검: 'USD는 시뮬레이션을 빠르게 한다.' 레슨을 가장 잘 따른 수정안은 무엇입니까?

- **A.** Pilot: −30% cell memory, if supported / 파일럿 셀 메모리 30%↓, 지원 가정 ✅
  - [정답] 이해관계자(시뮬레이션 담당)의 관찰 가능한 결과를 측정 목표·범위(파일럿)·가정과 함께 적었습니다.
- **B.** USD is the industry standard, so it's fast / USD는 업계 표준이라 빠르다
  - [오답 · 함정: 권위] 결과·범위·가정이 없습니다. 정답의 근거: 결과·목표·범위·가정을 모두 담습니다.
- **C.** We will convert every sim asset to USD / 모든 시뮬레이션 에셋을 USD로 변환한다
  - [오답 · 함정: 활동] 활동 계획이지 결과가 아닙니다. 정답의 근거: 결과·목표·범위·가정을 모두 담습니다.
- **D.** USD will make simulation 10x faster everywhere / USD로 모든 곳에서 10배 빨라진다
  - [오답 · 함정: 과장] 범위와 가정 없는 과장입니다. 정답의 근거: 결과·목표·범위·가정을 모두 담습니다.

<details><summary>종합 해설</summary>

정답: A. 결과·목표·범위·가정을 모두 담습니다.  
  
왜 그런가요?  
효과는 기능이 아니라 이해관계자별 관찰 가능한 결과로 말합니다. 효과를 약속할 때는 ① 측정 가능한 목표, ② 범위(한 개 파일럿 라인), ③ 가정을 함께 적습니다.  
  
기억 팁: 누구·얼마나·어디서·어떤 조건.  
  
다시 볼 곳: 레슨 「이해관계자 가치」 6단계 '좋은 효과 문장의 세 요소', 핵심 먼저: 3줄 요약

</details>

### Q-D4-088 · 4.1 · Advanced · 분석 · doc-verified

A pilot's assumption turns out false: the sim tool can't read team layers. What should the proposer do, per the lesson?

> 파일럿의 가정이 틀렸습니다. 시뮬레이션 도구가 팀별 레이어를 읽지 못합니다. 레슨에 따르면 제안자는 어떻게 해야 합니까?

- **A.** Keep the original target silently / 원래 목표를 조용히 유지
  - [오답 · 함정: 은폐] 가정 실패를 숨기면 신뢰를 잃습니다. 정답의 근거: 가정 실패는 공개하고 목표를 고칩니다.
- **B.** Say so openly and revise the target / 공개하고 목표를 수정 ✅
  - [정답] 가정이 틀리면 목표도 달라질 수 있다는 점을 숨기지 않는 것이 신뢰를 만듭니다. 결과를 알리고 목표를 다시 세웁니다.
- **C.** Report activity counts instead / 대신 활동 지표를 보고
  - [오답 · 함정: 지표 바꿔치기] 활동 지표는 결과가 아닙니다. 정답의 근거: 가정 실패는 공개하고 목표를 고칩니다.
- **D.** Declare USD a total failure / USD가 완전히 실패했다고 선언
  - [오답 · 함정: 과잉 일반화] 가정 하나가 틀린 것이지 전체 판단은 아닙니다. 정답의 근거: 가정 실패는 공개하고 목표를 고칩니다.

<details><summary>종합 해설</summary>

정답: B. 가정 실패는 공개하고 목표를 고칩니다.  
  
왜 그런가요?  
도입 효과는 '증명된 사실'이 아니라 '검증할 가설'입니다. 가정이 틀리면 목표도 달라질 수 있다는 점을 숨기지 않는 것이 신뢰를 만듭니다.  
  
기억 팁: 실험 결과를 정직하게.  
  
다시 볼 곳: 레슨 「이해관계자 가치」 5단계 '효과는 검증할 가설', 6단계 '좋은 효과 문장의 세 요소'

</details>

### Q-D4-089 · 4.1 · Advanced · 분석 · doc-verified

Match each audience to the best benefit: (1) engineers, (2) simulation, (3) pipeline, (4) managers.

> 청중과 가장 맞는 효과를 연결하십시오: (1) 엔지니어, (2) 시뮬레이션, (3) 파이프라인, (4) 관리자.

- **A.** Conversions, lock-in, conflicts, memory / 변환, 벤더 종속, 충돌, 메모리
  - [오답 · 함정: 뒤섞임] 모든 짝이 어긋났습니다. 정답의 근거: 청중마다 맞는 결과가 있습니다.
- **B.** Lock-in, conversions, memory, conflicts / 벤더 종속, 변환, 메모리, 충돌
  - [오답 · 함정: 역순] 순서가 뒤바뀌었습니다. 정답의 근거: 청중마다 맞는 결과가 있습니다.
- **C.** Memory, conflicts, lock-in, conversions / 메모리, 충돌, 벤더 종속, 변환
  - [오답 · 함정: 뒤섞임] 엔지니어와 시뮬레이션이 바뀌었습니다. 정답의 근거: 청중마다 맞는 결과가 있습니다.
- **D.** Conflicts, memory, conversions, lock-in / 충돌, 메모리, 변환, 벤더 종속 ✅
  - [정답] 엔지니어는 덮어쓰기 충돌 감소, 시뮬레이션은 메모리 절감, 파이프라인은 변환·재작업 감소, 관리자는 벤더 종속 감소입니다.

<details><summary>종합 해설</summary>

정답: D. 청중마다 맞는 결과가 있습니다.  
  
왜 그런가요?  
레이어 기반 비파괴 편집은 덮어쓰기 충돌 감소(엔지니어), 레퍼런스/인스턴싱은 메모리 절감(시뮬레이션 담당), 공통 씬 기술은 변환·재작업 감소(파이프라인 담당), 표준 기반 데이터는 벤더 종속 감소(관리자)입니다.  
  
기억 팁: 충돌·메모리·변환·종속.  
  
다시 볼 곳: 레슨 「이해관계자 가치」 2단계 '엔지니어와 시뮬레이션 담당', 3단계 '파이프라인 담당과 관리자'

</details>

### Q-D4-090 · 4.1 · Advanced · 분석 · doc-verified

Two proposals compete. A: 'Train 30 staff and convert 1,000 files.' B: 'On one pilot line, cut handoff time 20%, assuming our DCC exports layers.' Which is stronger and why?

> 두 제안이 경쟁합니다. A: '직원 30명 교육, 파일 1,000개 변환.' B: '파일럿 1개 라인에서 핸드오프 시간 20% 단축, DCC가 레이어를 내보낸다는 가정.' 어느 쪽이 더 강하며 이유는 무엇입니까?

- **A.** A: bigger numbers mean more value / A: 숫자가 커서 가치가 크다
  - [오답 · 함정: 숫자 착각] 활동량은 결과가 아닙니다. 정답의 근거: 결과·범위·가정을 갖춘 가설이 강합니다.
- **B.** B: testable, scoped, with premise / B: 범위·전제 있는 결과 ✅
  - [정답] B는 측정 가능한 목표, 범위, 가정을 갖춘 검증할 가설이고, A는 활동 지표만 나열합니다.
- **C.** A: training always guarantees results / A: 교육은 항상 결과를 보장
  - [오답 · 함정: 보장] 교육은 전제일 뿐입니다. 정답의 근거: 결과·범위·가정을 갖춘 가설이 강합니다.
- **D.** Neither; never state assumptions / 둘 다 아님, 가정은 밝히지 말 것
  - [오답 · 함정: 반대] 가정을 밝히는 것이 신뢰를 만듭니다. 정답의 근거: 결과·범위·가정을 갖춘 가설이 강합니다.

<details><summary>종합 해설</summary>

정답: B. 결과·범위·가정을 갖춘 가설이 강합니다.  
  
왜 그런가요?  
'USD 파일 1,000개 변환', '직원 30명 교육 완료' 같은 활동 지표는 결과(outcome)가 아닙니다. 효과를 약속할 때는 ① 측정 가능한 목표, ② 범위(한 개 파일럿 라인), ③ 가정을 함께 적습니다.  
  
기억 팁: 한 일 vs 시험할 결과.  
  
다시 볼 곳: 레슨 「이해관계자 가치」 5단계 '효과는 검증할 가설', 6단계 '좋은 효과 문장의 세 요소'

</details>

### Q-D4-091 · 4.2 · Beginner · 기억 · doc-verified

A new hire asks what Hydra is. Which answer is accurate?

> 신입이 Hydra가 무엇인지 묻습니다. 정확한 답은 무엇입니까?

- **A.** A single real-time renderer / 실시간 렌더러 하나의 이름
  - [오답 · 함정: 렌더러 이름] Hydra는 렌더러 하나가 아니라 구조입니다. 정답의 근거: Hydra = 렌더링 프레임워크입니다.
- **B.** A rendering framework / 렌더링 프레임워크 ✅
  - [정답] Hydra는 장면 데이터와 그림을 그리는 렌더러 사이를 이어 주는 OpenUSD의 렌더링 프레임워크입니다.
- **C.** A USD text file format / USD 텍스트 파일 포맷 종류
  - [오답 · 함정: 포맷] 파일 포맷이 아닙니다. 정답의 근거: Hydra = 렌더링 프레임워크입니다.
- **D.** A layer composition rule / 레이어 합성 규칙 중 하나
  - [오답 · 함정: 합성] 합성 규칙이 아닙니다. 정답의 근거: Hydra = 렌더링 프레임워크입니다.

<details><summary>종합 해설</summary>

정답: B. Hydra = 렌더링 프레임워크입니다.  
  
왜 그런가요?  
Hydra는 '장면 데이터'와 '그림을 그리는 렌더러' 사이를 이어 주는 OpenUSD의 렌더링 프레임워크입니다. Hydra와 Storm은 다릅니다. Hydra는 구조(프레임워크), Storm은 그 위에서 동작하는 렌더 델리게이트 하나입니다.  
  
기억 팁: 구조 = Hydra.  
  
다시 볼 곳: 레슨 「Hydra 아키텍처」 5단계 '시험 포인트 세 가지', 핵심 먼저: 3줄 요약

</details>

### Q-D4-092 · 4.2 · Beginner · 기억 · doc-verified

Opening a stage in usdview, a trainee sees a fast interactive viewport. Which bundled delegate is drawing it?

> 교육생이 usdview로 스테이지를 열자 빠른 대화형 뷰포트가 보입니다. 이 화면을 그리는 기본 포함 델리게이트는 무엇입니까?

- **A.** Render Index tool / 렌더 인덱스 도구
  - [오답 · 함정: 인덱스] 렌더 인덱스는 변경 관리 목록입니다. 정답의 근거: usdview의 실시간 델리게이트 = Storm입니다.
- **B.** UsdImaging layer / UsdImaging 변환 계층
  - [오답 · 함정: 씬 델리게이트] UsdImaging은 씬 델리게이트 역할입니다.
- **C.** Storm (HdStorm) ✅
  - [정답] OpenUSD에는 실시간 렌더 델리게이트인 Storm(HdStorm)이 포함되어 있고, usdview가 이를 사용합니다.
- **D.** HdTiny delegate / HdTiny 델리게이트
  - [오답 · 함정: 예제] HdTiny는 구현 예제입니다. 정답의 근거: usdview의 실시간 델리게이트 = Storm입니다.

<details><summary>종합 해설</summary>

정답: C. usdview의 실시간 델리게이트 = Storm입니다.  
  
왜 그런가요?  
OpenUSD에는 실시간 렌더 델리게이트인 Storm(HdStorm)이 포함되어 있고, usdview가 이를 사용합니다. 구현 예제인 HdEmbree, HdTiny도 들어 있습니다.  
  
기억 팁: usdview 화면 = Storm.  
  
다시 볼 곳: 레슨 「Hydra 아키텍처」 4단계 'OpenUSD에 들어 있는 렌더 델리게이트'

</details>

### Q-D4-093 · 4.2 · Beginner · 기억 · doc-verified

Which Hydra part tracks what changed and manages what to draw?

> Hydra에서 무엇이 바뀌었는지 추적하고 그릴 대상을 관리하는 부분은 무엇입니까?

- **A.** Render index / 렌더 인덱스 ✅
  - [정답] 렌더 인덱스는 무엇이 바뀌었는지 추적하고, 그릴 대상을 관리하는 목록입니다. 비유로는 인쇄 대기열입니다.
- **B.** Scene delegate / 씬 델리게이트
  - [오답 · 함정: 공급] 씬 델리게이트는 장면 정보를 넘겨줍니다. 정답의 근거: 변경 추적·대상 관리 = 렌더 인덱스입니다.
- **C.** Render delegate / 렌더 델리게이트
  - [오답 · 함정: 그리기] 렌더 델리게이트는 실제 이미지를 만듭니다. 정답의 근거: 변경 추적·대상 관리 = 렌더 인덱스입니다.
- **D.** Session layer / 세션 레이어
  - [오답 · 함정: 레이어] 세션 레이어는 Hydra 구성 요소가 아닙니다. 정답의 근거: 변경 추적·대상 관리 = 렌더 인덱스입니다.

<details><summary>종합 해설</summary>

정답: A. 변경 추적·대상 관리 = 렌더 인덱스입니다.  
  
왜 그런가요?  
렌더 인덱스(Render Index): 무엇이 바뀌었는지 추적하고, 그릴 대상을 관리하는 목록입니다. 비유로는 '인쇄 대기열'입니다.  
  
기억 팁: 인쇄 대기열.  
  
다시 볼 곳: 레슨 「Hydra 아키텍처」 2단계 'Hydra의 세 부분'

</details>

### Q-D4-094 · 4.2 · Beginner · 기억 · doc-verified

For a USD stage, which component plays the scene delegate role?

> USD 스테이지에서 씬 델리게이트 역할을 하는 구성 요소는 무엇입니까?

- **A.** usdview app / usdview 앱
  - [오답 · 함정: 앱] usdview는 Hydra를 쓰는 뷰어 앱입니다. 정답의 근거: USD 스테이지의 씬 델리게이트 = UsdImaging입니다.
- **B.** HdStorm delegate / HdStorm 델리게이트
  - [오답 · 함정: 렌더 델리게이트] HdStorm은 렌더 델리게이트입니다. 정답의 근거: USD 스테이지의 씬 델리게이트 = UsdImaging입니다.
- **C.** UsdImaging ✅
  - [정답] 씬 델리게이트는 장면 정보를 Hydra가 이해하는 형태로 넘겨주며, USD 스테이지는 UsdImaging이 이 역할을 합니다.
- **D.** HdEmbree delegate / HdEmbree 델리게이트
  - [오답 · 함정: 예제 델리게이트] HdEmbree는 렌더 델리게이트 구현 예제입니다.

<details><summary>종합 해설</summary>

정답: C. USD 스테이지의 씬 델리게이트 = UsdImaging입니다.  
  
왜 그런가요?  
씬 델리게이트(Scene Delegate): 장면 정보를 Hydra가 이해하는 형태로 넘겨줍니다. USD 스테이지는 UsdImaging이 이 역할을 합니다.  
  
기억 팁: 문서를 인쇄용 데이터로.  
  
다시 볼 곳: 레슨 「Hydra 아키텍처」 2단계 'Hydra의 세 부분'

</details>

### Q-D4-095 · 4.2 · Beginner · 이해 · doc-verified

In the printer analogy, what is the render delegate?

> 프린터 비유에서 렌더 델리게이트는 무엇에 해당합니까?

- **A.** The printer driver / 프린터 드라이버 ✅
  - [정답] Hydra에서는 렌더 델리게이트가 프린터 드라이버 역할입니다. 앱은 인쇄 기능을 한 번만 만들고 프린터 회사는 드라이버만 만듭니다.
- **B.** The print queue / 인쇄 대기열 목록
  - [오답 · 함정: 인덱스] 인쇄 대기열은 렌더 인덱스입니다. 정답의 근거: 렌더 델리게이트 = 프린터 드라이버입니다.
- **C.** The source document / 원본 문서
  - [오답 · 함정: 데이터] 원본 문서는 USD 장면입니다. 정답의 근거: 렌더 델리게이트 = 프린터 드라이버입니다.
- **D.** The office desk / 사무실 책상
  - [오답 · 함정: 무관] 비유에 없는 요소입니다. 정답의 근거: 렌더 델리게이트 = 프린터 드라이버입니다.

<details><summary>종합 해설</summary>

정답: A. 렌더 델리게이트 = 프린터 드라이버입니다.  
  
왜 그런가요?  
Hydra에서는 렌더 델리게이트가 이 '프린터 드라이버' 역할입니다. 그리고 인쇄를 한다고 원본 문서가 바뀌지 않듯, 렌더링을 한다고 USD 레이어가 바뀌지 않습니다.  
  
기억 팁: 드라이버만 바꾸면 다른 프린터.  
  
다시 볼 곳: 레슨 「Hydra 아키텍처」 쉬운 비유: 문서와 프린터 드라이버

</details>

### Q-D4-096 · 4.2 · Beginner · 이해 · doc-verified

A reviewer switches from Storm to a path tracer. Does the USD file change?

> 리뷰어가 Storm에서 패스 트레이서로 바꿉니다. USD 파일이 바뀝니까?

- **A.** No; delegates only read / 아니다, 델리게이트는 읽기만 ✅
  - [정답] 렌더 델리게이트는 데이터를 읽기만 합니다. 렌더러를 바꿔도 USD 파일 내용은 바뀌지 않습니다.
- **B.** Yes; materials get rewritten / 그렇다, 재질이 다시 쓰인다
  - [오답 · 함정: 재작성] 델리게이트는 오피니언을 쓰지 않습니다. 정답의 근거: 렌더러 교체는 USD 데이터 변경이 아닙니다.
- **C.** Yes; a new layer is added / 그렇다, 새 레이어가 추가된다
  - [오답 · 함정: 레이어 추가] 렌더러 교체는 데이터 변경이 아닙니다. 정답의 근거: 렌더러 교체는 USD 데이터 변경이 아닙니다.
- **D.** Only its file size changes / 파일 크기만 바뀐다
  - [오답 · 함정: 크기] 파일은 그대로입니다. 정답의 근거: 렌더러 교체는 USD 데이터 변경이 아닙니다.

<details><summary>종합 해설</summary>

정답: A. 렌더러 교체는 USD 데이터 변경이 아닙니다.  
  
왜 그런가요?  
렌더 델리게이트는 데이터를 읽기만 합니다. 렌더러를 바꿔도 USD 파일 내용은 바뀌지 않습니다.  
  
기억 팁: 인쇄해도 원본은 그대로.  
  
다시 볼 곳: 레슨 「Hydra 아키텍처」 핵심 먼저: 3줄 요약

</details>

### Q-D4-097 · 4.2 · Beginner · 기억 · doc-verified

Which two examples of render delegate implementations ship with OpenUSD besides Storm?

> Storm 외에 OpenUSD에 들어 있는 렌더 델리게이트 구현 예제 두 가지는 무엇입니까?

- **A.** UsdImaging and Sdf / UsdImaging과 Sdf
  - [오답 · 함정: 계층 혼동] UsdImaging은 씬 델리게이트, Sdf는 데이터 계층입니다.
- **B.** HdEmbree and HdTiny / HdEmbree와 HdTiny ✅
  - [정답] OpenUSD에는 Storm 외에 구현 예제인 HdEmbree, HdTiny도 들어 있습니다.
- **C.** usdview and usdcat / usdview와 usdcat
  - [오답 · 함정: 도구 혼동] 둘은 명령줄·뷰어 도구입니다. 정답의 근거: 예제 델리게이트 = HdEmbree, HdTiny입니다.
- **D.** UsdGeom and UsdShade / UsdGeom과 UsdShade
  - [오답 · 함정: 스키마 혼동] 둘은 스키마 모듈입니다. 정답의 근거: 예제 델리게이트 = HdEmbree, HdTiny입니다.

<details><summary>종합 해설</summary>

정답: B. 예제 델리게이트 = HdEmbree, HdTiny입니다.  
  
왜 그런가요?  
OpenUSD에는 실시간 렌더 델리게이트인 Storm(HdStorm)이 포함되어 있고, usdview가 이를 사용합니다. 구현 예제인 HdEmbree, HdTiny도 들어 있습니다.  
  
기억 팁: Hd로 시작하는 예제들.  
  
다시 볼 곳: 레슨 「Hydra 아키텍처」 4단계 'OpenUSD에 들어 있는 렌더 델리게이트'

</details>

### Q-D4-098 · 4.2 · Beginner · 기억 · doc-verified

What does it mean that a render delegate 'consumes scene data'?

> 렌더 델리게이트가 'consumes scene data'한다는 말은 무슨 뜻입니까?

- **A.** It compresses the data on disk / 디스크의 데이터를 압축한다
  - [오답 · 함정: 압축] 압축과 관계없습니다. 정답의 근거: consume = 읽어 사용, 수정 안 함입니다.
- **B.** It deletes the data after use / 사용 후 데이터를 지운다
  - [오답 · 함정: 직역] 소모해서 없앤다는 뜻이 아닙니다. 정답의 근거: consume = 읽어 사용, 수정 안 함입니다.
- **C.** It writes results into layers / 결과를 레이어에 써 넣는다
  - [오답 · 함정: 쓰기] 델리게이트는 레이어에 쓰지 않습니다. 정답의 근거: consume = 읽어 사용, 수정 안 함입니다.
- **D.** It reads but never modifies / 읽기만 하고 수정 안 함 ✅
  - [정답] consume scene data는 장면 데이터를 읽어 사용한다(수정하지 않음)는 뜻입니다.

<details><summary>종합 해설</summary>

정답: D. consume = 읽어 사용, 수정 안 함입니다.  
  
왜 그런가요?  
consume scene data는 장면 데이터를 읽어 사용하다(수정하지 않음)라는 뜻입니다. 렌더 델리게이트는 데이터를 읽기만 합니다.  
  
기억 팁: 먹는 게 아니라 읽는 것.  
  
다시 볼 곳: 레슨 「Hydra 아키텍처」 시험 영어, 핵심 먼저: 3줄 요약

</details>

### Q-D4-099 · 4.2 · Intermediate · 분석 · doc-verified

A vendor slide says 'Our app supports Storm, the Hydra framework'. What is wrong with this phrasing?

> 벤더 슬라이드에 '우리 앱은 Hydra 프레임워크인 Storm을 지원한다'고 적혀 있습니다. 이 표현의 문제는 무엇입니까?

- **A.** Storm is one delegate, not Hydra / Storm은 델리게이트 하나일 뿐 ✅
  - [정답] Hydra는 구조(프레임워크)이고 Storm은 그 위에서 동작하는 렌더 델리게이트 하나입니다.
- **B.** Storm is a file format, not a renderer / Storm은 렌더러가 아니라 파일 포맷
  - [오답 · 함정: 포맷] Storm은 실시간 렌더 델리게이트입니다. 정답의 근거: Hydra(구조)와 Storm(델리게이트)을 구분합니다.
- **C.** Hydra is only for offline rendering / Hydra는 오프라인 렌더링 전용
  - [오답 · 함정: 범위 오해] Hydra는 실시간·고품질 모두 연결합니다. 정답의 근거: Hydra(구조)와 Storm(델리게이트)을 구분합니다.
- **D.** Storm writes USD layers on render / Storm은 렌더할 때 USD 레이어를 씀
  - [오답 · 함정: 쓰기 오해] 델리게이트는 읽기만 합니다. 정답의 근거: Hydra(구조)와 Storm(델리게이트)을 구분합니다.

<details><summary>종합 해설</summary>

정답: A. Hydra(구조)와 Storm(델리게이트)을 구분합니다.  
  
왜 그런가요?  
Hydra와 Storm은 다릅니다. Hydra는 구조(프레임워크), Storm은 그 위에서 동작하는 렌더 델리게이트 하나입니다.  
  
기억 팁: 도로 vs 차 한 대.  
  
다시 볼 곳: 레슨 「Hydra 아키텍처」 5단계 '시험 포인트 세 가지'

</details>

### Q-D4-100 · 4.2 · Intermediate · 적용 · doc-verified

Put the Hydra data flow in order, starting from the USD stage.

> USD 스테이지에서 시작해 Hydra 데이터 흐름을 순서대로 놓으십시오.

- **A.** Index → scene deleg → render deleg / 인덱스 → 씬 델리게이트 → 렌더 델리게이트
  - [오답 · 함정: 순서 혼동] 씬 델리게이트가 먼저 정보를 넘깁니다. 정답의 근거: 공급 → 관리 → 그리기 순서입니다.
- **B.** Render deleg → index → scene deleg / 렌더 델리게이트 → 인덱스 → 씬 델리게이트
  - [오답 · 함정: 역순] 흐름이 거꾸로입니다. 정답의 근거: 공급 → 관리 → 그리기 순서입니다.
- **C.** Scene deleg → index → render deleg / 씬 델리게이트 → 인덱스 → 렌더 델리게이트 ✅
  - [정답] 스테이지 → 씬 델리게이트(UsdImaging) → 렌더 인덱스 → 렌더 델리게이트 → 이미지 순서입니다.
- **D.** Scene deleg → render deleg → index / 씬 델리게이트 → 렌더 델리게이트 → 인덱스
  - [오답 · 함정: 순서 혼동] 인덱스가 렌더 델리게이트보다 앞입니다. 정답의 근거: 공급 → 관리 → 그리기 순서입니다.

<details><summary>종합 해설</summary>

정답: C. 공급 → 관리 → 그리기 순서입니다.  
  
왜 그런가요?  
세 부분으로 나뉩니다. 씬 델리게이트(데이터 공급) → 렌더 인덱스(변경 관리) → 렌더 델리게이트(실제 그리기).  
  
기억 팁: 변환 → 대기열 → 드라이버.  
  
다시 볼 곳: 레슨 「Hydra 아키텍처」 핵심 먼저: 3줄 요약

</details>

### Q-D4-101 · 4.2 · Intermediate · 분석 · doc-verified

A plugin developer wants their render delegate to write a 'last rendered' timestamp back into the stage's layers. What does the lesson say about this flow?

> 플러그인 개발자가 렌더 델리게이트에서 '마지막 렌더 시각'을 스테이지 레이어에 다시 써 넣으려 합니다. 레슨은 이 흐름에 대해 무엇이라고 합니까?

- **A.** Delegates should always write back / 델리게이트는 항상 되써야 한다
  - [오답 · 함정: 쓰기 오해] 델리게이트는 레이어에 오피니언을 쓰지 않습니다. 정답의 근거: Hydra 흐름은 스테이지에서 이미지로 한 방향입니다.
- **B.** Data flows one way, not back / 데이터는 한 방향, 되돌아가지 않음 ✅
  - [정답] 화살표는 한 방향입니다. 렌더 델리게이트에서 스테이지 쪽으로 무언가를 다시 써 넣지 않습니다.
- **C.** The render index stores layer edits / 렌더 인덱스가 레이어 편집을 저장
  - [오답 · 함정: 인덱스 오해] 인덱스는 변경 추적 목록입니다. 정답의 근거: Hydra 흐름은 스테이지에서 이미지로 한 방향입니다.
- **D.** UsdImaging saves renders as layers / UsdImaging이 렌더를 레이어로 저장
  - [오답 · 함정: 역할 혼동] UsdImaging은 장면 정보를 공급합니다. 정답의 근거: Hydra 흐름은 스테이지에서 이미지로 한 방향입니다.

<details><summary>종합 해설</summary>

정답: B. Hydra 흐름은 스테이지에서 이미지로 한 방향입니다.  
  
왜 그런가요?  
화살표는 한 방향입니다. 렌더 델리게이트에서 스테이지 쪽으로 무언가를 다시 써 넣지 않습니다. 렌더 델리게이트는 레이어에 오피니언을 쓰지 않습니다.  
  
기억 팁: 드라이버는 원본을 고치지 않는다.  
  
다시 볼 곳: 레슨 「Hydra 아키텍처」 3단계 '데이터가 흐르는 방향', 5단계 '시험 포인트 세 가지'

</details>

### Q-D4-102 · 4.2 · Intermediate · 분석 · doc-verified

Two renderers are both 'Hydra compatible', yet the same robot looks different in each. Why?

> 두 렌더러가 모두 'Hydra 호환'인데 같은 로봇이 서로 다르게 보입니다. 이유는 무엇입니까?

- **A.** One is not really using Hydra / 하나는 사실 Hydra를 쓰지 않음
  - [오답 · 함정: 근거 없음] 둘 다 호환이라는 전제와 맞지 않습니다. 정답의 근거: 호환성은 같은 이미지를 보장하지 않습니다.
- **B.** One renderer edited the USD file / 한 렌더러가 USD 파일을 수정함
  - [오답 · 함정: 쓰기 오해] 델리게이트는 데이터를 읽기만 합니다. 정답의 근거: 호환성은 같은 이미지를 보장하지 않습니다.
- **C.** Hydra randomizes colors each run / Hydra가 실행마다 색을 무작위화
  - [오답 · 함정: 무작위] 그런 동작은 없습니다. 정답의 근거: 호환성은 같은 이미지를 보장하지 않습니다.
- **D.** Compatible ≠ identical images / 호환 ≠ 같은 이미지 ✅
  - [정답] 'Hydra 호환'은 데이터를 주고받을 수 있다는 뜻이지, 모든 렌더러가 똑같은 이미지를 만든다는 뜻이 아닙니다.

<details><summary>종합 해설</summary>

정답: D. 호환성은 같은 이미지를 보장하지 않습니다.  
  
왜 그런가요?  
'Hydra 호환'은 데이터를 주고받을 수 있다는 뜻이지, 모든 렌더러가 똑같은 이미지를 만든다는 뜻이 아닙니다.  
  
기억 팁: 같은 문서, 다른 프린터 색감.  
  
다시 볼 곳: 레슨 「Hydra 아키텍처」 5단계 '시험 포인트 세 가지'

</details>

### Q-D4-103 · 4.2 · Intermediate · 적용 · doc-verified

An app supports Hydra. A user wants to view the same scene with a different renderer. What do they change?

> 앱이 Hydra를 지원합니다. 사용자가 같은 장면을 다른 렌더러로 보고 싶어 합니다. 무엇을 바꿉니까?

- **A.** The USD file's contents / USD 파일 내용
  - [오답 · 함정: 데이터 수정] 렌더러 교체에 데이터 수정은 필요 없습니다. 정답의 근거: 델리게이트만 바꾸면 됩니다.
- **B.** Just the render delegate / 렌더 델리게이트만 ✅
  - [정답] Hydra를 지원하는 앱에서는 델리게이트만 바꿔 같은 장면을 다른 렌더러로 볼 수 있습니다.
- **C.** The scene delegate code / 씬 델리게이트 코드
  - [오답 · 함정: 공급 측] 공급 측은 그대로 둡니다. 정답의 근거: 델리게이트만 바꾸면 됩니다.
- **D.** Every layer's file format / 모든 레이어의 파일 포맷
  - [오답 · 함정: 포맷] 포맷과 관계없습니다. 정답의 근거: 델리게이트만 바꾸면 됩니다.

<details><summary>종합 해설</summary>

정답: B. 델리게이트만 바꾸면 됩니다.  
  
왜 그런가요?  
여러 상용·오픈소스 렌더러도 자체 Hydra 렌더 델리게이트를 제공하므로, Hydra를 지원하는 앱에서는 델리게이트만 바꿔 같은 장면을 다른 렌더러로 볼 수 있습니다. swap delegates는 델리게이트를 바꾸다라는 뜻입니다.  
  
기억 팁: 드라이버만 교체.  
  
다시 볼 곳: 레슨 「Hydra 아키텍처」 4단계 'OpenUSD에 들어 있는 렌더 델리게이트', 시험 영어

</details>

### Q-D4-104 · 4.2 · Intermediate · 분석 · doc-verified

Why does Hydra reduce integration work for apps and renderers?

> Hydra가 앱과 렌더러의 통합 작업을 줄이는 이유는 무엇입니까?

- **A.** It removes the need for any renderer / 렌더러가 아예 필요 없어진다
  - [오답 · 함정: 대체] Hydra는 렌더러를 연결하는 구조입니다. 정답의 근거: 공통 연결 구조가 조합 수를 줄입니다.
- **B.** It makes all renderers identical / 모든 렌더러를 똑같이 만든다
  - [오답 · 함정: 동일화] 렌더러마다 결과는 다를 수 있습니다. 정답의 근거: 공통 연결 구조가 조합 수를 줄입니다.
- **C.** One shared link in between / 중간의 공통 연결 구조 ✅
  - [정답] 앱마다 렌더러마다 연결 코드를 따로 만들면 일이 끝없이 늘어납니다. Hydra는 그 사이에 공통 연결 구조를 둡니다.
- **D.** It converts USD into one image format / USD를 한 이미지 포맷으로 변환
  - [오답 · 함정: 변환] 변환 도구가 아닙니다. 정답의 근거: 공통 연결 구조가 조합 수를 줄입니다.

<details><summary>종합 해설</summary>

정답: C. 공통 연결 구조가 조합 수를 줄입니다.  
  
왜 그런가요?  
앱마다 렌더러마다 연결 코드를 따로 만들면 일이 끝없이 늘어납니다. Hydra는 그 사이에 공통 연결 구조를 두어 이 문제를 줄입니다.  
  
기억 팁: 드라이버 표준 덕분.  
  
다시 볼 곳: 레슨 「Hydra 아키텍처」 1단계 '렌더러란 무엇이고, 왜 Hydra가 필요한가'

</details>

### Q-D4-105 · 4.2 · Intermediate · 적용 · doc-verified

A robotics team needs a sensor-simulation renderer to view their USD stage. Where does that renderer plug into Hydra?

> 로보틱스 팀이 센서 시뮬레이션용 렌더러로 USD 스테이지를 봐야 합니다. 그 렌더러는 Hydra의 어디에 연결됩니까?

- **A.** As a new USD layer / 새 USD 레이어로
  - [오답 · 함정: 레이어] 렌더러는 레이어가 아닙니다. 정답의 근거: 렌더러는 렌더 델리게이트로 연결됩니다.
- **B.** As the scene delegate / 씬 델리게이트로
  - [오답 · 함정: 공급 측] 씬 델리게이트는 장면 정보를 넘기는 쪽입니다. 정답의 근거: 렌더러는 렌더 델리게이트로 연결됩니다.
- **C.** As the render index / 렌더 인덱스로
  - [오답 · 함정: 관리 측] 렌더 인덱스는 변경 관리 목록입니다. 정답의 근거: 렌더러는 렌더 델리게이트로 연결됩니다.
- **D.** As a render delegate / 렌더 델리게이트로 ✅
  - [정답] Storm, 고품질 렌더러, 센서 시뮬레이션용 렌더러 등은 렌더 델리게이트 자리에 연결됩니다.

<details><summary>종합 해설</summary>

정답: D. 렌더러는 렌더 델리게이트로 연결됩니다.  
  
왜 그런가요?  
[렌더 델리게이트] Storm(실시간 미리보기), 고품질 렌더러, 센서 시뮬레이션용 렌더러 등. 렌더 델리게이트(Render Delegate): 렌더 인덱스와 씬 델리게이트의 정보를 받아 실제 이미지를 만드는 렌더러 연결부입니다.  
  
기억 팁: 그리는 쪽 = 렌더 델리게이트.  
  
다시 볼 곳: 레슨 「Hydra 아키텍처」 2단계 'Hydra의 세 부분'

</details>

### Q-D4-106 · 4.2 · Intermediate · 분석 · doc-verified

A trainee reads about a 'Scene Index' in recent OpenUSD and worries the exam requires it. What does the lesson say?

> 교육생이 최신 OpenUSD의 '씬 인덱스'에 대해 읽고 시험에 필요할까 걱정합니다. 레슨은 무엇이라고 합니까?

- **A.** Out of scope; 3 parts suffice / 범위 밖, 세 부분이면 충분 ✅
  - [정답] 최신 OpenUSD는 내부적으로 씬 인덱스라는 구조도 사용하지만 이 과정에서는 다루지 않으며, 세 부분과 데이터 흐름을 이해하면 충분합니다.
- **B.** It replaces render delegates fully / 렌더 델리게이트를 완전히 대체
  - [오답 · 함정: 대체 오해] 레슨은 그렇게 설명하지 않습니다. 정답의 근거: 시험 대비는 세 부분과 흐름입니다.
- **C.** It is the same thing as Storm / Storm과 같은 것이다
  - [오답 · 함정: 혼동] 씬 인덱스는 Storm이 아닙니다. 정답의 근거: 시험 대비는 세 부분과 흐름입니다.
- **D.** It must be memorized in detail / 자세히 외워야 한다
  - [오답 · 함정: 범위 과장] 이 과정의 범위 밖입니다. 정답의 근거: 시험 대비는 세 부분과 흐름입니다.

<details><summary>종합 해설</summary>

정답: A. 시험 대비는 세 부분과 흐름입니다.  
  
왜 그런가요?  
최신 OpenUSD는 내부적으로 씬 인덱스(Scene Index)라는 구조도 사용합니다. 이 과정에서는 다루지 않으며, 시험 대비로는 위의 세 부분과 데이터 흐름을 이해하면 충분합니다.  
  
기억 팁: 핵심 셋에 집중.  
  
다시 볼 곳: 레슨 「Hydra 아키텍처」 더 알아보기

</details>

### Q-D4-107 · 4.2 · Intermediate · 적용 · doc-verified

A manager asks, 'What exactly is a renderer?' Which explanation matches the lesson?

> 매니저가 '렌더러가 정확히 뭔가요?'라고 묻습니다. 레슨과 맞는 설명은 무엇입니까?

- **A.** Turns 3D scenes into images / 3D 장면 데이터를 이미지로 만듦 ✅
  - [정답] 렌더러는 3D 장면 데이터를 받아 화면에 보이는 이미지로 만드는 프로그램입니다.
- **B.** Composes layers into a stage / 레이어를 합성해 스테이지를 만듦
  - [오답 · 함정: 합성] 합성은 USD 코어의 역할입니다. 정답의 근거: 렌더러 = 장면 데이터 → 이미지입니다.
- **C.** Stores versions of USD files / USD 파일 버전을 보관함
  - [오답 · 함정: 버전 관리] 버전 관리 도구가 아닙니다. 정답의 근거: 렌더러 = 장면 데이터 → 이미지입니다.
- **D.** Converts CAD files into USD / CAD 파일을 USD로 변환함
  - [오답 · 함정: 변환] 변환기가 아닙니다. 정답의 근거: 렌더러 = 장면 데이터 → 이미지입니다.

<details><summary>종합 해설</summary>

정답: A. 렌더러 = 장면 데이터 → 이미지입니다.  
  
왜 그런가요?  
렌더러(Renderer)는 3D 장면 데이터를 받아 화면에 보이는 이미지로 만드는 프로그램입니다. 빠르게 미리 보는 실시간 렌더러도 있고, 시간이 걸려도 사진처럼 만드는 고품질 렌더러도 있습니다.  
  
기억 팁: 데이터 → 그림.  
  
다시 볼 곳: 레슨 「Hydra 아키텍처」 1단계 '렌더러란 무엇이고, 왜 Hydra가 필요한가'

</details>

### Q-D4-108 · 4.2 · Advanced · 분석 · doc-verified

Three claims about Hydra are posted on a team wiki page. Which trio of claims is entirely right?

> 팀 위키에 Hydra에 관한 주장 세 개가 올라와 있습니다. 세 주장이 모두 옳은 묶음은 무엇입니까?

- **A.** Framework; one-way; read-only / 프레임워크·한 방향·읽기 전용 ✅
  - [정답] Hydra는 프레임워크이고, 데이터는 스테이지에서 이미지로 한 방향으로 흐르며, 렌더 델리게이트는 데이터를 읽기만 합니다.
- **B.** Renderer; one-way; read-only / 렌더러 이름·한 방향·읽기 전용
  - [오답 · 함정: 정의 오류] Hydra는 렌더러 하나의 이름이 아닙니다. 정답의 근거: 구조·한 방향·읽기 전용입니다.
- **C.** Framework; two-way; read-only / 프레임워크·양방향·읽기 전용
  - [오답 · 함정: 흐름 오류] 데이터는 되돌아가지 않습니다. 정답의 근거: 구조·한 방향·읽기 전용입니다.
- **D.** Framework; one-way; writes layers / 프레임워크·한 방향·레이어 기록
  - [오답 · 함정: 쓰기 오류] 델리게이트는 레이어에 쓰지 않습니다. 정답의 근거: 구조·한 방향·읽기 전용입니다.

<details><summary>종합 해설</summary>

정답: A. 구조·한 방향·읽기 전용입니다.  
  
왜 그런가요?  
Hydra는 '장면 데이터'와 '그림을 그리는 렌더러' 사이를 이어 주는 OpenUSD의 렌더링 프레임워크입니다. 화살표는 한 방향입니다. 렌더 델리게이트는 데이터를 읽기만 합니다.  
  
기억 팁: 구조, 일방통행, 읽기만.  
  
다시 볼 곳: 레슨 「Hydra 아키텍처」 3단계 '데이터가 흐르는 방향', 핵심 먼저: 3줄 요약

</details>

### Q-D4-109 · 4.2 · Advanced · 분석 · doc-verified

A team lead claims: 'Switching from Storm to our path tracer will change our approved USD materials, so we must re-approve the files.' What is the flaw?

> 팀 리드가 'Storm에서 패스 트레이서로 바꾸면 승인된 USD 재질이 바뀌므로 파일을 다시 승인해야 한다'고 주장합니다. 결함은 무엇입니까?

- **A.** Materials are stored in the renderer / 재질은 렌더러 안에 저장됨
  - [오답 · 함정: 저장 위치 오해] 재질은 USD 레이어에 있습니다. 정답의 근거: 데이터 승인과 이미지 결과를 구분합니다.
- **B.** Path tracers can't read USD at all / 패스 트레이서는 USD를 못 읽음
  - [오답 · 함정: 호환 부정] Hydra 델리게이트라면 데이터를 받습니다. 정답의 근거: 데이터 승인과 이미지 결과를 구분합니다.
- **C.** Storm is required for approval / 승인에는 Storm이 필수
  - [오답 · 함정: 규칙 오해] 그런 규칙은 없습니다. 정답의 근거: 데이터 승인과 이미지 결과를 구분합니다.
- **D.** Files are unchanged; images may differ / 파일 불변, 이미지만 차이 ✅
  - [정답] 렌더러 교체는 USD 데이터 변경이 아닙니다. 다만 렌더러마다 해석이 달라 이미지는 다를 수 있으므로 이미지 리뷰는 별도로 봅니다.

<details><summary>종합 해설</summary>

정답: D. 데이터 승인과 이미지 결과를 구분합니다.  
  
왜 그런가요?  
렌더 델리게이트는 레이어에 오피니언을 쓰지 않습니다. 렌더러 교체는 USD 데이터 변경이 아닙니다. 'Hydra 호환'은 데이터를 주고받을 수 있다는 뜻이지, 모든 렌더러가 똑같은 이미지를 만든다는 뜻이 아닙니다.  
  
기억 팁: 파일은 그대로, 사진은 달라질 수 있다.  
  
다시 볼 곳: 레슨 「Hydra 아키텍처」 5단계 '시험 포인트 세 가지'

</details>

### Q-D4-110 · 4.2 · Advanced · 분석 · doc-verified

Map each printer-analogy element to Hydra: document-to-print-data step, print queue, printer driver.

> 프린터 비유의 요소를 Hydra에 대응시키십시오: 문서를 인쇄용 데이터로 바꾸는 단계, 인쇄 대기열, 프린터 드라이버.

- **A.** Render index, scene deleg, render deleg / 렌더 인덱스, 씬 델리게이트, 렌더 델리게이트
  - [오답 · 함정: 앞 뒤바뀜] 앞의 두 개가 바뀌었습니다. 정답의 근거: 변환·대기열·드라이버 = 씬·인덱스·렌더입니다.
- **B.** Render deleg, render index, scene deleg / 렌더 델리게이트, 렌더 인덱스, 씬 델리게이트
  - [오답 · 함정: 양끝 뒤바뀜] 처음과 끝이 바뀌었습니다. 정답의 근거: 변환·대기열·드라이버 = 씬·인덱스·렌더입니다.
- **C.** Scene deleg, render index, render deleg / 씬 델리게이트, 렌더 인덱스, 렌더 델리게이트 ✅
  - [정답] 인쇄용 데이터로 바꾸는 단계는 씬 델리게이트, 인쇄 대기열은 렌더 인덱스, 프린터 드라이버는 렌더 델리게이트입니다.
- **D.** Scene deleg, render deleg, render index / 씬 델리게이트, 렌더 델리게이트, 렌더 인덱스
  - [오답 · 함정: 뒤 뒤바뀜] 뒤의 두 개가 바뀌었습니다. 정답의 근거: 변환·대기열·드라이버 = 씬·인덱스·렌더입니다.

<details><summary>종합 해설</summary>

정답: C. 변환·대기열·드라이버 = 씬·인덱스·렌더입니다.  
  
왜 그런가요?  
씬 델리게이트는 비유로 '문서를 인쇄용 데이터로 바꾸는 단계'입니다. 렌더 인덱스는 비유로 '인쇄 대기열'입니다. 렌더 델리게이트는 비유로 '프린터 드라이버'입니다.  
  
기억 팁: 변환 → 대기열 → 드라이버.  
  
다시 볼 곳: 레슨 「Hydra 아키텍처」 2단계 'Hydra의 세 부분', 쉬운 비유: 문서와 프린터 드라이버

</details>

### Q-D4-111 · 4.2 · Advanced · 분석 · doc-verified

A studio evaluates a new renderer. It ships a Hydra render delegate. Which expectation is justified?

> 스튜디오가 새 렌더러를 평가합니다. 그 렌더러는 Hydra 렌더 델리게이트를 제공합니다. 정당한 기대는 무엇입니까?

- **A.** It will rewrite our USD files / USD 파일을 다시 쓸 것이다
  - [오답 · 함정: 쓰기 오해] 델리게이트는 읽기만 합니다. 정답의 근거: 데이터는 같고, 이미지는 검토합니다.
- **B.** Pixel-identical output to Storm / Storm과 픽셀 단위로 같은 결과
  - [오답 · 함정: 동일 이미지] 렌더러마다 재질·조명 해석이 다를 수 있습니다. 정답의 근거: 데이터는 같고, 이미지는 검토합니다.
- **C.** Same data; review images / 같은 데이터, 이미지는 검토 ✅
  - [정답] Hydra를 지원하는 앱에서는 델리게이트만 바꿔 같은 장면을 볼 수 있지만, 호환이 같은 이미지를 뜻하지는 않으므로 결과는 따로 검토합니다.
- **D.** It needs its own scene format / 자체 장면 포맷이 필요하다
  - [오답 · 함정: 포맷] 같은 USD 데이터를 받습니다. 정답의 근거: 데이터는 같고, 이미지는 검토합니다.

<details><summary>종합 해설</summary>

정답: C. 데이터는 같고, 이미지는 검토합니다.  
  
왜 그런가요?  
Hydra를 지원하는 앱에서는 델리게이트만 바꿔 같은 장면을 다른 렌더러로 볼 수 있습니다. 'Hydra 호환'은 데이터를 주고받을 수 있다는 뜻이지, 모든 렌더러가 똑같은 이미지를 만든다는 뜻이 아닙니다.  
  
기억 팁: 연결은 보장, 그림은 확인.  
  
다시 볼 곳: 레슨 「Hydra 아키텍처」 4단계 'OpenUSD에 들어 있는 렌더 델리게이트', 5단계 '시험 포인트 세 가지'

</details>

### Q-D4-112 · 4.3 · Beginner · 이해 · doc-verified

During a remote review, the client's screenshot of plant.usd doesn't match the studio's. Could both really be opening the exact same file?

> 원격 리뷰 중 고객의 plant.usd 스크린샷이 스튜디오 것과 다릅니다. 둘이 정말 똑같은 파일을 열고 있을 수 있습니까?

- **A.** No; same file means same image / 아니다, 같은 파일은 같은 이미지
  - [오답 · 함정: 단정] 같은 파일이면 같은 이미지라는 생각은 흔한 실수입니다. 정답의 근거: 같은 파일이라도 조건이 다르면 이미지가 다릅니다.
- **B.** Yes; settings and state can differ / 그렇다, 설정·상태가 다를 수 있다 ✅
  - [정답] 같은 USD 파일이라도 렌더러, 설정, 색 관리, 카메라, 조명, 씬 상태가 다르면 이미지가 다릅니다.
- **C.** Only if the file is corrupted / 파일이 손상된 경우만
  - [오답 · 함정: 손상] 손상 없이도 조건이 다르면 달라집니다. 정답의 근거: 같은 파일이라도 조건이 다르면 이미지가 다릅니다.
- **D.** Only on different operating systems / 운영체제가 다를 때만
  - [오답 · 함정: OS] 운영체제보다 렌더링 조건이 핵심입니다. 정답의 근거: 같은 파일이라도 조건이 다르면 이미지가 다릅니다.

<details><summary>종합 해설</summary>

정답: B. 같은 파일이라도 조건이 다르면 이미지가 다릅니다.  
  
왜 그런가요?  
같은 USD 파일이라도 렌더러, 설정, 색 관리, 카메라, 조명, 씬 상태가 다르면 이미지가 다릅니다.  
  
기억 팁: 같은 레시피, 다른 오븐.  
  
다시 볼 곳: 레슨 「시각화 전략」 핵심 먼저: 3줄 요약

</details>

### Q-D4-113 · 4.3 · Beginner · 기억 · doc-verified

Which settings belong to the 'renderer' part of a rendering contract?

> 렌더링 계약의 '렌더러' 항목에 속하는 설정은 무엇입니까?

- **A.** Variant picks and timecode / 배리언트 선택과 타임코드
  - [오답 · 함정: 씬 상태] 그것은 씬 상태 항목입니다. 정답의 근거: 렌더러 항목 = 델리게이트·버전·설정입니다.
- **B.** Delegate, version, samples / 델리게이트·버전·샘플 수 ✅
  - [정답] 렌더 델리게이트와 버전을 맞추고, 렌더러 설정(샘플 수, 해상도 등)도 맞춥니다.
- **C.** Color space and display / 색 공간과 디스플레이 변환
  - [오답 · 함정: 색 관리] 그것은 색 관리 항목입니다. 정답의 근거: 렌더러 항목 = 델리게이트·버전·설정입니다.
- **D.** Camera prim and lights / 카메라 프림과 조명 레이어
  - [오답 · 함정: 카메라·조명] 그것은 카메라·조명 항목입니다. 정답의 근거: 렌더러 항목 = 델리게이트·버전·설정입니다.

<details><summary>종합 해설</summary>

정답: B. 렌더러 항목 = 델리게이트·버전·설정입니다.  
  
왜 그런가요?  
렌더 델리게이트와 버전(Storm vs 패스 트레이서)을 맞춥니다. 렌더러 설정(샘플 수, 해상도 등)도 맞춥니다.  
  
기억 팁: 오븐 종류와 온도.  
  
다시 볼 곳: 레슨 「시각화 전략」 1단계 '렌더러와 렌더러 설정'

</details>

### Q-D4-114 · 4.3 · Beginner · 기억 · doc-verified

What does 'color management' cover in a review setup?

> 리뷰 설정에서 'color management'는 무엇을 다룹니까?

- **A.** Choosing paint colors for props / 프롭 페인트 색 고르기
  - [오답 · 함정: 일상 의미] 재질 색 선택이 아닙니다. 정답의 근거: 색 관리 = 색 공간·디스플레이 변환입니다.
- **B.** Color space and display transform / 색 공간·디스플레이 변환 ✅
  - [정답] color management는 색 공간과 디스플레이 변환 관리입니다. 색 관리 = 색 공간·디스플레이 변환입니다.
- **C.** Sorting layers by color tags / 색 태그로 레이어 정렬
  - [오답 · 함정: 정렬] 레이어 정렬과 관계없습니다. 정답의 근거: 색 관리 = 색 공간·디스플레이 변환입니다.
- **D.** Limiting the number of lights / 조명 개수 제한하기
  - [오답 · 함정: 조명] 조명 수 제한이 아닙니다. 정답의 근거: 색 관리 = 색 공간·디스플레이 변환입니다.

<details><summary>종합 해설</summary>

정답: B. 색 관리 = 색 공간·디스플레이 변환입니다.  
  
왜 그런가요?  
color management는 색 공간과 디스플레이 변환 관리입니다. 컬러 매니지먼트(색 공간, 디스플레이 변환)를 맞춥니다.  
  
기억 팁: 같은 모니터 보정.  
  
다시 볼 곳: 레슨 「시각화 전략」 2단계 '색 관리, 카메라, 조명', 시험 영어

</details>

### Q-D4-115 · 4.3 · Beginner · 기억 · doc-verified

Which items make up the 'scene state' that reviewers must match?

> 리뷰어가 맞춰야 하는 '씬 상태'를 이루는 항목은 무엇입니까?

- **A.** Focal length only / 초점 거리 하나만
  - [오답 · 함정: 카메라] 카메라 항목의 일부입니다. 정답의 근거: 씬 상태 = 배리언트·페이로드·타임코드·세션 오버라이드입니다.
- **B.** Samples and output resolution / 렌더 샘플 수와 출력 해상도
  - [오답 · 함정: 렌더러 설정] 렌더러 설정 항목입니다. 정답의 근거: 씬 상태 = 배리언트·페이로드·타임코드·세션 오버라이드입니다.
- **C.** Color space and LUTs / 색 공간과 LUT
  - [오답 · 함정: 색 관리] 색 관리 항목입니다. 정답의 근거: 씬 상태 = 배리언트·페이로드·타임코드·세션 오버라이드입니다.
- **D.** Variants, payloads, timecode / 배리언트·페이로드·타임코드 ✅
  - [정답] 씬 상태는 배리언트 선택, 페이로드 로드 여부, 타임코드, 세션 레이어 오버라이드입니다.

<details><summary>종합 해설</summary>

정답: D. 씬 상태 = 배리언트·페이로드·타임코드·세션 오버라이드입니다.  
  
왜 그런가요?  
씬 상태(배리언트 선택, 페이로드 로드 여부, 타임코드, 세션 레이어 오버라이드)도 맞춰야 합니다.  
  
기억 팁: 같은 장면, 같은 순간.  
  
다시 볼 곳: 레슨 「시각화 전략」 3단계 '씬 상태'

</details>

### Q-D4-116 · 4.3 · Beginner · 이해 · doc-verified

Does supporting Hydra guarantee that every renderer shows identical materials?

> Hydra를 지원하면 모든 렌더러가 같은 재질을 보여 준다고 보장됩니까?

- **A.** Only for real-time renderers / 실시간 렌더러에만 해당
  - [오답 · 함정: 범위] 렌더러 종류와 무관하게 보장되지 않습니다. 정답의 근거: 호환성 ≠ 같은 이미지입니다.
- **B.** Yes; Hydra unifies all shading / 그렇다, Hydra가 셰이딩을 통일
  - [오답 · 함정: 통일 오해] Hydra는 연결 구조일 뿐입니다. 정답의 근거: 호환성 ≠ 같은 이미지입니다.
- **C.** Yes, if both use the same GPU / 같은 GPU를 쓰면 그렇다
  - [오답 · 함정: 하드웨어] GPU가 같아도 해석은 다를 수 있습니다. 정답의 근거: 호환성 ≠ 같은 이미지입니다.
- **D.** No; interpretation can differ / 아니다, 해석이 다를 수 있다 ✅
  - [정답] Hydra 덕분에 여러 렌더러가 같은 데이터를 받을 수 있지만, 렌더러마다 재질 해석, 조명 계산 방식이 다를 수 있습니다.

<details><summary>종합 해설</summary>

정답: D. 호환성 ≠ 같은 이미지입니다.  
  
왜 그런가요?  
Hydra 덕분에 여러 렌더러가 같은 데이터를 받을 수 있지만, '아키텍처 호환성 = 동일한 이미지'는 아닙니다. 렌더러마다 재질 해석, 조명 계산 방식이 다를 수 있습니다.  
  
기억 팁: 같은 악보, 다른 연주.  
  
다시 볼 곳: 레슨 「시각화 전략」 4단계 'Hydra 호환 ≠ 같은 이미지'

</details>

### Q-D4-117 · 4.3 · Beginner · 이해 · doc-verified

In the same-recipe-different-kitchen analogy, what must be matched to compare two dishes fairly?

> 같은 레시피, 다른 주방 비유에서 두 요리를 공정하게 비교하려면 무엇을 맞춰야 합니까?

- **A.** The price of food / 음식 가격
  - [오답 · 함정: 무관] 비유의 요점이 아닙니다. 정답의 근거: 데이터가 같아도 조건을 맞춰야 비교됩니다.
- **B.** Only the recipe text / 레시피 글자만
  - [오답 · 함정: 데이터만] 레시피(데이터)가 같아도 결과가 다릅니다. 정답의 근거: 데이터가 같아도 조건을 맞춰야 비교됩니다.
- **C.** The chefs' names / 요리사 이름
  - [오답 · 함정: 무관] 비유의 요점이 아닙니다. 정답의 근거: 데이터가 같아도 조건을 맞춰야 비교됩니다.
- **D.** The kitchen conditions / 주방 조건 ✅
  - [정답] 오븐 종류, 온도, 조리 시간, 접시 조명이 다르면 요리가 달라 보이므로 주방 조건을 맞춰야 합니다.

<details><summary>종합 해설</summary>

정답: D. 데이터가 같아도 조건을 맞춰야 비교됩니다.  
  
왜 그런가요?  
같은 레시피라도 오븐 종류, 온도, 조리 시간, 접시 조명이 다르면 사진 속 요리가 달라 보입니다. 두 요리를 공정하게 비교하려면 주방 조건을 맞춰야 합니다.  
  
기억 팁: 오븐·온도·조명을 맞춘다.  
  
다시 볼 곳: 레슨 「시각화 전략」 쉬운 비유: 같은 요리법, 다른 주방

</details>

### Q-D4-118 · 4.3 · Beginner · 기억 · doc-verified

What is the 'rendering contract' in this lesson?

> 이 레슨에서 '렌더링 계약'은 무엇입니까?

- **A.** Agreed conditions for comparison / 비교를 위한 합의 조건 ✅
  - [정답] 이미지를 비교 가능하게 만드는 합의된 조건 전체를 렌더링 계약이라고 부를 수 있습니다.
- **B.** A legal license for a renderer / 렌더러의 법적 라이선스
  - [오답 · 함정: 법률] 법적 계약이 아닙니다. 정답의 근거: 렌더링 계약 = 비교 가능성을 위한 합의 조건입니다.
- **C.** A price quote for render farm time / 렌더 팜 시간 견적서
  - [오답 · 함정: 비용] 비용 계약이 아닙니다. 정답의 근거: 렌더링 계약 = 비교 가능성을 위한 합의 조건입니다.
- **D.** A rule that only Storm may be used / Storm만 쓰라는 규칙
  - [오답 · 함정: 도구 고정] 특정 렌더러 강제가 아닙니다. 정답의 근거: 렌더링 계약 = 비교 가능성을 위한 합의 조건입니다.

<details><summary>종합 해설</summary>

정답: A. 렌더링 계약 = 비교 가능성을 위한 합의 조건입니다.  
  
왜 그런가요?  
리뷰용 카메라·조명·배리언트 선택을 별도의 리뷰 레이어로 만들고, 렌더러 설정을 문서화해 함께 공유하면 재현성이 높아집니다. 이렇게 이미지를 비교 가능하게 만드는 합의된 조건 전체를 렌더링 계약이라고 부를 수 있습니다.  
  
기억 팁: 조건 합의서.  
  
다시 볼 곳: 레슨 「시각화 전략」 5단계 '렌더링 계약 만들기'

</details>

### Q-D4-119 · 4.3 · Beginner · 기억 · doc-verified

A memo asks for a 'comparable review' between two studios. What does that require?

> 메모가 두 스튜디오 간 'comparable review'를 요청합니다. 무엇이 필요합니까?

- **A.** Matched-condition images / 같은 조건의 이미지 ✅
  - [정답] comparable review는 비교 가능한 리뷰이며, 렌더러·설정·색 관리·카메라·조명·씬 상태를 맞춰야 합니다.
- **B.** The two cheapest renderers / 가장 싼 렌더러 두 개
  - [오답 · 함정: 비용] 비용은 비교 가능성과 무관합니다. 정답의 근거: 비교 가능한 리뷰 = 조건을 맞춘 리뷰입니다.
- **C.** Images at any resolution / 아무 해상도의 이미지
  - [오답 · 함정: 조건 무시] 해상도도 맞춰야 할 설정입니다. 정답의 근거: 비교 가능한 리뷰 = 조건을 맞춘 리뷰입니다.
- **D.** One studio's opinion only / 한 스튜디오 판단만
  - [오답 · 함정: 일방] 조건을 맞춘 이미지 비교가 필요합니다. 정답의 근거: 비교 가능한 리뷰 = 조건을 맞춘 리뷰입니다.

<details><summary>종합 해설</summary>

정답: A. 비교 가능한 리뷰 = 조건을 맞춘 리뷰입니다.  
  
왜 그런가요?  
comparable review는 비교 가능한 리뷰입니다. 같은 USD 파일이라도 렌더러, 설정, 색 관리, 카메라, 조명, 씬 상태가 다르면 이미지가 다릅니다.  
  
기억 팁: 같은 조건이라야 비교.  
  
다시 볼 곳: 레슨 「시각화 전략」 시험 영어, 핵심 먼저: 3줄 요약

</details>

### Q-D4-120 · 4.3 · Intermediate · 분석 · doc-verified

Renderer, settings, and camera all match, yet one reviewer sees the robot arm raised and the other sees it lowered. What is the likely cause?

> 렌더러·설정·카메라가 모두 같은데 한 리뷰어는 로봇팔이 올라가 있고 다른 리뷰어는 내려가 있습니다. 가능성이 큰 원인은 무엇입니까?

- **A.** Different color spaces / 서로 다른 색 공간
  - [오답 · 함정: 색 관리] 색 공간은 자세를 바꾸지 않습니다. 정답의 근거: 자세 차이는 타임코드부터 확인합니다.
- **B.** Different timecodes / 서로 다른 타임코드 ✅
  - [정답] 두 리뷰어가 서로 다른 타임코드를 보고 있으면 로봇팔이 한쪽은 올라가 있고 한쪽은 내려가 있습니다.
- **C.** Different sample counts / 서로 다른 샘플 수
  - [오답 · 함정: 렌더러 설정] 샘플 수는 노이즈와 관련됩니다. 정답의 근거: 자세 차이는 타임코드부터 확인합니다.
- **D.** Different file formats / 서로 다른 파일 포맷
  - [오답 · 함정: 포맷] 같은 파일을 열었습니다. 정답의 근거: 자세 차이는 타임코드부터 확인합니다.

<details><summary>종합 해설</summary>

정답: B. 자세 차이는 타임코드부터 확인합니다.  
  
왜 그런가요?  
씬 상태(배리언트 선택, 페이로드 로드 여부, 타임코드, 세션 레이어 오버라이드)도 맞춰야 합니다. 예를 들어 두 리뷰어가 서로 다른 타임코드를 보고 있으면 로봇팔이 한쪽은 올라가 있고 한쪽은 내려가 있습니다.  
  
기억 팁: 같은 순간을 보고 있나.  
  
다시 볼 곳: 레슨 「시각화 전략」 3단계 '씬 상태'

</details>

### Q-D4-121 · 4.3 · Intermediate · 적용 · doc-verified

A client and the studio keep disagreeing about the look of a cell. What does the lesson recommend sharing?

> 고객과 스튜디오가 셀 모습을 두고 계속 판단이 엇갈립니다. 레슨은 무엇을 공유하라고 권합니까?

- **A.** A flattened copy of the cell only / 셀의 평탄화 사본만
  - [오답 · 함정: 평탄화] 조건이 공유되지 않습니다. 정답의 근거: 리뷰 레이어 + 렌더러 설정 문서를 공유합니다.
- **B.** Screenshots without any settings / 설정 없는 스크린샷
  - [오답 · 함정: 결과만] 조건 없이 결과만 주면 재현할 수 없습니다. 정답의 근거: 리뷰 레이어 + 렌더러 설정 문서를 공유합니다.
- **C.** A review layer plus renderer notes / 리뷰 레이어·설정 문서 ✅
  - [정답] 리뷰용 카메라·조명·배리언트 선택을 별도의 리뷰 레이어로 만들고, 렌더러 설정을 문서화해 함께 공유하면 재현성이 높아집니다.
- **D.** A promise to use better monitors / 더 좋은 모니터 약속
  - [오답 · 함정: 장비] 조건 합의가 아닙니다. 정답의 근거: 리뷰 레이어 + 렌더러 설정 문서를 공유합니다.

<details><summary>종합 해설</summary>

정답: C. 리뷰 레이어 + 렌더러 설정 문서를 공유합니다.  
  
왜 그런가요?  
리뷰용 카메라·조명·배리언트 선택을 리뷰 레이어로 묶고 렌더러 설정을 문서화해 공유합니다. 리뷰용 카메라·조명·배리언트 선택을 별도의 리뷰 레이어로 만들고, 렌더러 설정을 문서화해 함께 공유하면 재현성이 높아집니다.  
  
기억 팁: 조건을 파일로 묶어 보낸다.  
  
다시 볼 곳: 레슨 「시각화 전략」 5단계 '렌더링 계약 만들기', 핵심 먼저: 3줄 요약

</details>

### Q-D4-122 · 4.3 · Intermediate · 분석 · doc-verified

One reviewer sees the gripper's 'damaged' look; another sees 'clean'. Same renderer, camera, and frame. Which mismatch should be checked?

> 한 리뷰어는 그리퍼의 'damaged' 모습을, 다른 리뷰어는 'clean'을 봅니다. 렌더러·카메라·프레임은 같습니다. 어떤 불일치를 확인해야 합니까?

- **A.** Display transform / 디스플레이 변환
  - [오답 · 함정: 색 관리] 색 변환은 모습 종류를 바꾸지 않습니다. 정답의 근거: 모습 종류 차이는 배리언트 선택을 봅니다.
- **B.** Variant selection / 배리언트 선택 ✅
  - [정답] 씬 상태에는 배리언트 선택이 포함되며, 배리언트 선택/페이로드 로드 상태를 맞추지 않는 것은 흔한 실수입니다.
- **C.** Sample count / 렌더 샘플 수
  - [오답 · 함정: 렌더러 설정] 샘플 수는 다른 배리언트를 만들지 않습니다. 정답의 근거: 모습 종류 차이는 배리언트 선택을 봅니다.
- **D.** Focal length / 카메라 초점 거리
  - [오답 · 함정: 카메라] 카메라는 같다고 했습니다. 정답의 근거: 모습 종류 차이는 배리언트 선택을 봅니다.

<details><summary>종합 해설</summary>

정답: B. 모습 종류 차이는 배리언트 선택을 봅니다.  
  
왜 그런가요?  
씬 상태(배리언트 선택, 페이로드 로드 여부, 타임코드, 세션 레이어 오버라이드)도 맞춰야 합니다.  
  
기억 팁: 어느 옷을 입혔나.  
  
다시 볼 곳: 레슨 「시각화 전략」 3단계 '씬 상태'

</details>

### Q-D4-123 · 4.3 · Intermediate · 적용 · doc-verified

A shot looks washed out on one machine and saturated on another, with identical renderer settings. Which contract item is likely mismatched?

> 렌더러 설정이 같은데 한 장비에서는 색이 바래 보이고 다른 장비에서는 진하게 보입니다. 어떤 계약 항목이 어긋났을 가능성이 큽니까?

- **A.** Color management / 색 관리 ✅
  - [정답] 컬러 매니지먼트(색 공간, 디스플레이 변환)가 다르면 같은 렌더도 다르게 보입니다.
- **B.** Payload load state / 페이로드 로드 상태
  - [오답 · 함정: 씬 상태] 로드 상태는 색감을 바꾸지 않습니다. 정답의 근거: 색감 차이는 색 관리부터 봅니다.
- **C.** Variant selections / 배리언트 선택 상태
  - [오답 · 함정: 씬 상태] 증상이 색감 차이입니다. 정답의 근거: 색감 차이는 색 관리부터 봅니다.
- **D.** Camera prim choice / 카메라 프림 선택
  - [오답 · 함정: 카메라] 카메라는 구도를 바꿉니다. 정답의 근거: 색감 차이는 색 관리부터 봅니다.

<details><summary>종합 해설</summary>

정답: A. 색감 차이는 색 관리부터 봅니다.  
  
왜 그런가요?  
컬러 매니지먼트(색 공간, 디스플레이 변환)를 맞춥니다. color management는 색 공간과 디스플레이 변환 관리입니다.  
  
기억 팁: 모니터 보정이 같은가.  
  
다시 볼 곳: 레슨 「시각화 전략」 2단계 '색 관리, 카메라, 조명', 시험 영어

</details>

### Q-D4-124 · 4.3 · Intermediate · 분석 · doc-verified

A lead says 'Both studios use Hydra, so our images will match automatically'. What is the error?

> 리드가 '두 스튜디오 모두 Hydra를 쓰니 이미지가 자동으로 같을 것'이라고 합니다. 오류는 무엇입니까?

- **A.** Images match only on Mondays / 이미지는 월요일에만 같다
  - [오답 · 함정: 무관] 근거 없는 주장입니다. 정답의 근거: 호환성과 동일 이미지를 구분합니다.
- **B.** Hydra works only in one studio / Hydra는 한 스튜디오에서만 동작
  - [오답 · 함정: 제약 오해] 그런 제약은 없습니다. 정답의 근거: 호환성과 동일 이미지를 구분합니다.
- **C.** Hydra edits files to match / Hydra가 파일을 고쳐 맞춘다
  - [오답 · 함정: 쓰기 오해] Hydra는 데이터를 수정하지 않습니다. 정답의 근거: 호환성과 동일 이미지를 구분합니다.
- **D.** Compatibility ≠ identical images / 호환성 ≠ 같은 이미지 ✅
  - [정답] Hydra로 여러 렌더러가 같은 데이터를 받을 수 있지만, 아키텍처 호환성이 같은 이미지를 뜻하지는 않습니다.

<details><summary>종합 해설</summary>

정답: D. 호환성과 동일 이미지를 구분합니다.  
  
왜 그런가요?  
Hydra로 여러 렌더러가 같은 데이터를 받을 수 있지만, 아키텍처 호환성이 같은 이미지를 뜻하지는 않습니다. 렌더러마다 재질 해석, 조명 계산 방식이 다를 수 있습니다.  
  
기억 팁: 같은 통로, 다른 해석.  
  
다시 볼 곳: 레슨 「시각화 전략」 4단계 'Hydra 호환 ≠ 같은 이미지', 핵심 먼저: 3줄 요약

</details>

### Q-D4-125 · 4.3 · Intermediate · 적용 · doc-verified

One reviewer's machine never loaded the conveyor payload, so the conveyor is missing in their render. Which part of the contract covers this?

> 한 리뷰어 장비에서는 컨베이어 페이로드를 로드하지 않아 렌더에서 컨베이어가 빠졌습니다. 계약의 어느 부분이 이를 다룹니까?

- **A.** Renderer settings / 렌더러 설정
  - [오답 · 함정: 렌더러] 로드 여부는 렌더러 설정이 아닙니다. 정답의 근거: 페이로드 로드 여부 = 씬 상태입니다.
- **B.** Color management / 색 관리 항목
  - [오답 · 함정: 색 관리] 색 관리는 물체 존재를 바꾸지 않습니다. 정답의 근거: 페이로드 로드 여부 = 씬 상태입니다.
- **C.** Scene state / 씬 상태 ✅
  - [정답] 씬 상태에는 페이로드 로드 여부가 포함됩니다. 배리언트 선택/페이로드 로드 상태를 맞추지 않는 것은 흔한 실수입니다.
- **D.** Camera and lights / 카메라와 조명
  - [오답 · 함정: 카메라·조명] 물체 누락 원인이 아닙니다. 정답의 근거: 페이로드 로드 여부 = 씬 상태입니다.

<details><summary>종합 해설</summary>

정답: C. 페이로드 로드 여부 = 씬 상태입니다.  
  
왜 그런가요?  
씬 상태(배리언트 선택, 페이로드 로드 여부, 타임코드, 세션 레이어 오버라이드)도 맞춰야 합니다.  
  
기억 팁: 불 꺼진 방은 안 보인다.  
  
다시 볼 곳: 레슨 「시각화 전략」 3단계 '씬 상태'

</details>

### Q-D4-126 · 4.3 · Intermediate · 분석 · doc-verified

A reviewer has a local session-layer override that hides a guard rail. Another reviewer doesn't. Which item explains the image difference?

> 한 리뷰어에게는 안전 난간을 숨기는 로컬 세션 레이어 오버라이드가 있고 다른 리뷰어에게는 없습니다. 이미지 차이를 설명하는 항목은 무엇입니까?

- **A.** Sample count / 렌더 샘플 수
  - [오답 · 함정: 렌더러 설정] 샘플 수는 물체를 숨기지 않습니다. 정답의 근거: 세션 오버라이드도 씬 상태입니다.
- **B.** Renderer version mismatch / 렌더러 버전 불일치 문제
  - [오답 · 함정: 렌더러] 숨김은 렌더러 버전 문제가 아닙니다. 정답의 근거: 세션 오버라이드도 씬 상태입니다.
- **C.** Display transform / 디스플레이 변환
  - [오답 · 함정: 색 관리] 색 변환은 물체를 숨기지 않습니다. 정답의 근거: 세션 오버라이드도 씬 상태입니다.
- **D.** Session-layer overrides / 세션 레이어 오버라이드 ✅
  - [정답] 씬 상태에는 세션 레이어 오버라이드가 포함되므로 리뷰어마다 다르면 이미지가 달라집니다.

<details><summary>종합 해설</summary>

정답: D. 세션 오버라이드도 씬 상태입니다.  
  
왜 그런가요?  
씬 상태(배리언트 선택, 페이로드 로드 여부, 타임코드, 세션 레이어 오버라이드)도 맞춰야 합니다.  
  
기억 팁: 개인 메모가 화면을 바꾼다.  
  
다시 볼 곳: 레슨 「시각화 전략」 3단계 '씬 상태'

</details>

### Q-D4-127 · 4.3 · Intermediate · 적용 · doc-verified

Two vendors compare renders, but one uses the shot camera and the other a free viewport camera with a different focal length. Which contract item fixes this?

> 두 벤더가 렌더를 비교하는데 한쪽은 샷 카메라를, 다른 쪽은 초점 거리가 다른 자유 뷰포트 카메라를 씁니다. 어떤 계약 항목이 이를 바로잡습니까?

- **A.** Payload state / 페이로드 상태
  - [오답 · 함정: 씬 상태] 카메라 차이가 원인입니다. 정답의 근거: 같은 카메라 프림과 초점 거리를 씁니다.
- **B.** Camera choice / 카메라 지정 ✅
  - [정답] 카메라(어떤 카메라 프림, 초점 거리)와 조명(어떤 조명 레이어 사용)도 맞춥니다.
- **C.** Color space / 색 공간 설정
  - [오답 · 함정: 색 관리] 구도 차이는 색과 무관합니다. 정답의 근거: 같은 카메라 프림과 초점 거리를 씁니다.
- **D.** Sample count / 샘플 수 설정
  - [오답 · 함정: 렌더러 설정] 구도 차이는 샘플과 무관합니다. 정답의 근거: 같은 카메라 프림과 초점 거리를 씁니다.

<details><summary>종합 해설</summary>

정답: B. 같은 카메라 프림과 초점 거리를 씁니다.  
  
왜 그런가요?  
카메라(어떤 카메라 프림, 초점 거리)와 조명(어떤 조명 레이어 사용)도 맞춥니다.  
  
기억 팁: 같은 눈으로 본다.  
  
다시 볼 곳: 레슨 「시각화 전략」 2단계 '색 관리, 카메라, 조명'

</details>

### Q-D4-128 · 4.3 · Intermediate · 분석 · doc-verified

Studio A uses Storm and Studio B uses a path tracer; both claim the other's materials are 'wrong'. What does the lesson suggest first?

> A 스튜디오는 Storm, B 스튜디오는 패스 트레이서를 쓰며 서로 상대 재질이 '틀렸다'고 합니다. 레슨은 먼저 무엇을 제안합니까?

- **A.** Agree on delegate and version / 델리게이트와 버전을 합의 ✅
  - [정답] 렌더 델리게이트와 버전(Storm vs 패스 트레이서)을 맞춥니다. 렌더러마다 재질 해석이 다를 수 있습니다.
- **B.** Rewrite all materials at once / 모든 재질을 즉시 다시 작성
  - [오답 · 함정: 성급함] 조건을 맞추기 전에는 원인을 알 수 없습니다. 정답의 근거: 먼저 렌더러 조건을 맞춥니다.
- **C.** Declare Storm always correct / Storm이 항상 옳다고 선언
  - [오답 · 함정: 권위] 어느 쪽이 옳다는 문제가 아닙니다. 정답의 근거: 먼저 렌더러 조건을 맞춥니다.
- **D.** Stop reviewing together / 공동 리뷰를 중단
  - [오답 · 함정: 회피] 조건을 맞추면 비교할 수 있습니다. 정답의 근거: 먼저 렌더러 조건을 맞춥니다.

<details><summary>종합 해설</summary>

정답: A. 먼저 렌더러 조건을 맞춥니다.  
  
왜 그런가요?  
렌더 델리게이트와 버전(Storm vs 패스 트레이서)을 맞춥니다. 렌더러 설정(샘플 수, 해상도 등)도 맞춥니다. 렌더러마다 재질 해석, 조명 계산 방식이 다를 수 있습니다.  
  
기억 팁: 같은 오븐부터.  
  
다시 볼 곳: 레슨 「시각화 전략」 1단계 '렌더러와 렌더러 설정', 4단계 'Hydra 호환 ≠ 같은 이미지'

</details>

### Q-D4-129 · 4.3 · Advanced · 분석 · 심화 · code-verified

Two reviewers query the same animated arm at the frames they happen to be viewing. What does this code print?

> 두 리뷰어가 각자 보고 있는 프레임에서 같은 애니메이션 팔을 조회합니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
review = Usd.Stage.CreateInMemory()
lift = review.DefinePrim("/Cell/Arm").CreateAttribute("lift", Sdf.ValueTypeNames.Double)
lift.Set(0.0, 1); lift.Set(90.0, 48)
reviewer_a_frame, reviewer_b_frame = 1, 48
print(lift.Get(reviewer_a_frame), lift.Get(reviewer_b_frame))
```

- **A.** 0.0 0.0
  - [오답 · 함정: 첫 값 착각] 타임코드 48에서는 90이 나옵니다. 정답의 근거: 타임코드가 다르면 자세가 다릅니다.
- **B.** 90.0 90.0
  - [오답 · 함정: 최종값 착각] 타임코드 1에서는 첫 샘플 값이 나옵니다. 정답의 근거: 타임코드가 다르면 자세가 다릅니다.
- **C.** 0.0 90.0 ✅
  - [정답] 같은 파일이라도 타임코드 1과 48에서는 팔 각도가 0과 90으로 다릅니다. 씬 상태의 타임코드를 맞춰야 비교할 수 있습니다.
- **D.** 45.0 45.0
  - [오답 · 함정: 평균 착각] 각 리뷰어는 자기 프레임의 값을 봅니다. 정답의 근거: 타임코드가 다르면 자세가 다릅니다.

<details><summary>종합 해설</summary>

정답: C. 타임코드가 다르면 자세가 다릅니다.  
  
왜 그런가요?  
두 리뷰어가 서로 다른 타임코드를 보고 있으면 로봇팔이 한쪽은 올라가 있고 한쪽은 내려가 있습니다.  
  
기억 팁: 같은 영상, 다른 장면.  
  
다시 볼 곳: 레슨 「시각화 전략」 3단계 '씬 상태'

</details>

### Q-D4-130 · 4.3 · Advanced · 분석 · 심화 · code-verified

A reviewer switches a finish variant in their session layer only. What does this code print?

> 리뷰어가 자기 세션 레이어에서만 마감 배리언트를 바꿉니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
look = Usd.Stage.CreateInMemory()
arm = look.DefinePrim("/Cell/Arm")
finish = arm.GetVariantSets().AddVariantSet("finish")
for name, rough in [("matte", 0.9), ("gloss", 0.1)]:
    finish.AddVariant(name); finish.SetVariantSelection(name)
    with finish.GetVariantEditContext():
        arm.CreateAttribute("rough", Sdf.ValueTypeNames.Double).Set(rough)
finish.SetVariantSelection("matte")
look.SetEditTarget(look.GetSessionLayer())
arm.GetVariantSets().GetVariantSet("finish").SetVariantSelection("gloss")
print(arm.GetAttribute("rough").Get(), look.GetRootLayer().GetPrimAtPath("/Cell/Arm").variantSelections["finish"])
```

- **A.** 0.1 gloss
  - [오답 · 함정: 루트 변경 착각] 세션 레이어에서 바꾼 선택은 루트 레이어를 바꾸지 않습니다.
- **B.** 0.9 matte
  - [오답 · 함정: 세션 무시] 세션 레이어의 선택이 이 스테이지에서 더 강합니다.
- **C.** 0.1 matte ✅
  - [정답] 세션 레이어의 gloss 선택이 이 리뷰어 화면에서 이겨 거칠기 0.1이 보이지만, 공유 루트 레이어에는 matte가 그대로 남습니다. 리뷰어마다 씬 상태가 달라질 수 있습니다.
- **D.** 0.9 gloss
  - [오답 · 함정: 둘 다 반대] 보이는 값과 저장된 선택이 모두 틀렸습니다. 정답의 근거: 세션 오버라이드는 그 리뷰어 화면만 바꿉니다.

<details><summary>종합 해설</summary>

정답: C. 세션 오버라이드는 그 리뷰어 화면만 바꿉니다.  
  
왜 그런가요?  
씬 상태(배리언트 선택, 페이로드 로드 여부, 타임코드, 세션 레이어 오버라이드)도 맞춰야 합니다.  
  
기억 팁: 내 화면만 바뀐 옷.  
  
다시 볼 곳: 레슨 「시각화 전략」 3단계 '씬 상태'

</details>

### Q-D4-131 · 4.3 · Advanced · 분석 · doc-verified

A review package contains: the USD file and a screenshot. Which additions turn it into a rendering contract?

> 리뷰 패키지에 USD 파일과 스크린샷만 있습니다. 렌더링 계약이 되려면 무엇을 더해야 합니까?

- **A.** The reviewer's GPU model name / 리뷰어 GPU 모델명
  - [오답 · 함정: 하드웨어] GPU 정보만으로는 계약이 되지 않습니다. 정답의 근거: 조건을 리뷰 레이어와 문서로 묶습니다.
- **B.** A higher-resolution screenshot / 더 고해상도 스크린샷
  - [오답 · 함정: 결과만] 결과만으로는 조건을 재현할 수 없습니다. 정답의 근거: 조건을 리뷰 레이어와 문서로 묶습니다.
- **C.** A flattened copy of the file / 파일의 평탄화 사본
  - [오답 · 함정: 평탄화] 평탄화는 조건 공유가 아닙니다. 정답의 근거: 조건을 리뷰 레이어와 문서로 묶습니다.
- **D.** Review layer + settings notes / 리뷰 레이어·설정 문서 ✅
  - [정답] 리뷰용 카메라·조명·배리언트 선택을 리뷰 레이어로 묶고, 렌더러 설정과 색 관리 조건을 문서화해 함께 공유해야 비교 가능한 이미지가 됩니다.

<details><summary>종합 해설</summary>

정답: D. 조건을 리뷰 레이어와 문서로 묶습니다.  
  
왜 그런가요?  
리뷰용 카메라·조명·배리언트 선택을 별도의 리뷰 레이어로 만들고, 렌더러 설정을 문서화해 함께 공유하면 재현성이 높아집니다. 이렇게 이미지를 비교 가능하게 만드는 합의된 조건 전체를 렌더링 계약이라고 부를 수 있습니다.  
  
기억 팁: 레시피 + 주방 조건표.  
  
다시 볼 곳: 레슨 「시각화 전략」 5단계 '렌더링 계약 만들기'

</details>

### Q-D4-132 · 4.3 · Advanced · 분석 · doc-verified

Two images differ. Facts: same delegate and version; same samples; same color space; different camera prims; one has a payload unloaded. Which items must be aligned?

> 두 이미지가 다릅니다. 사실: 델리게이트·버전 같음, 샘플 수 같음, 색 공간 같음, 카메라 프림 다름, 한쪽은 페이로드 언로드. 무엇을 맞춰야 합니까?

- **A.** Renderer and its version / 렌더러와 그 버전
  - [오답 · 함정: 이미 같음] 델리게이트와 버전은 이미 같습니다. 정답의 근거: 다른 항목만 골라 맞춥니다.
- **B.** Camera and payload load state / 카메라·로드 상태 ✅
  - [정답] 렌더러·설정·색 관리는 이미 같으므로 남은 차이인 카메라와 씬 상태(페이로드 로드 여부)를 맞춥니다.
- **C.** Color space and samples / 색 공간과 샘플 수
  - [오답 · 함정: 이미 같음] 둘 다 이미 같습니다. 정답의 근거: 다른 항목만 골라 맞춥니다.
- **D.** Nothing; differences are random / 없음, 차이는 무작위
  - [오답 · 함정: 포기] 원인이 되는 차이가 분명히 있습니다. 정답의 근거: 다른 항목만 골라 맞춥니다.

<details><summary>종합 해설</summary>

정답: B. 다른 항목만 골라 맞춥니다.  
  
왜 그런가요?  
카메라(어떤 카메라 프림, 초점 거리)와 조명(어떤 조명 레이어 사용)도 맞춥니다. 씬 상태(배리언트 선택, 페이로드 로드 여부, 타임코드, 세션 레이어 오버라이드)도 맞춰야 합니다.  
  
기억 팁: 같은 건 두고 다른 것만.  
  
다시 볼 곳: 레슨 「시각화 전략」 2단계 '색 관리, 카메라, 조명', 3단계 '씬 상태'

</details>

### Q-D4-133 · 4.4 · Beginner · 이해 · doc-verified

A vendor's website says only 'Supports USD'. Why is that not enough to plan with?

> 벤더 웹사이트에 'USD 지원'이라고만 적혀 있습니다. 왜 이것만으로는 계획을 세울 수 없습니까?

- **A.** USD support is always complete / USD 지원은 항상 완전하다
  - [오답 · 함정: 과신] 지원 범위는 툴마다 다릅니다. 정답의 근거: 'USD 지원'은 점검표로 바꿔 확인합니다.
- **B.** Too vague; check item by item / 너무 모호해 항목별 확인 필요 ✅
  - [정답] 'USD 지원'은 너무 모호하므로 데이터 방향, 컴포지션 보존, 지오메트리, 재질, 애니메이션, 물리, 커스텀 데이터, 버전별로 확인합니다.
- **C.** Websites can't mention USD / 웹사이트는 USD를 언급할 수 없다
  - [오답 · 함정: 무관] 근거 없는 주장입니다. 정답의 근거: 'USD 지원'은 점검표로 바꿔 확인합니다.
- **D.** Only the price matters here / 가격만 중요하다
  - [오답 · 함정: 논점 이탈] 기능별 확인이 필요합니다. 정답의 근거: 'USD 지원'은 점검표로 바꿔 확인합니다.

<details><summary>종합 해설</summary>

정답: B. 'USD 지원'은 점검표로 바꿔 확인합니다.  
  
왜 그런가요?  
'USD 지원'은 너무 모호하므로 데이터 방향, 컴포지션 보존, 지오메트리, 재질, 애니메이션, 물리, 커스텀 데이터, 버전별로 확인합니다.  
  
기억 팁: 시동 말고 점검표.  
  
다시 볼 곳: 레슨 「도구 호환성: 'USD 지원'을 넘어서」 핵심 먼저: 3줄 요약

</details>

### Q-D4-134 · 4.4 · Beginner · 기억 · doc-verified

What does 'round trip' mean when evaluating a tool?

> 툴을 평가할 때 'round trip'은 무슨 뜻입니까?

- **A.** Rendering a turntable animation / 턴테이블 애니메이션 렌더링
  - [오답 · 함정: 렌더] 렌더링과 관계없습니다. 정답의 근거: round trip = 왕복 시 데이터 유지입니다.
- **B.** Sending files to a client by mail / 고객에게 파일을 메일로 보내기
  - [오답 · 함정: 일상 의미] 출장이나 발송이 아닙니다. 정답의 근거: round trip = 왕복 시 데이터 유지입니다.
- **C.** Export then re-import keeps data / 왕복해도 데이터 유지 ✅
  - [정답] round trip은 내보냈다가 다시 가져와도 데이터가 유지되는 것(왕복)입니다.
- **D.** Opening a file twice in one day / 하루에 파일을 두 번 열기
  - [오답 · 함정: 횟수] 여는 횟수가 아닙니다. 정답의 근거: round trip = 왕복 시 데이터 유지입니다.

<details><summary>종합 해설</summary>

정답: C. round trip = 왕복 시 데이터 유지입니다.  
  
왜 그런가요?  
round trip은 내보냈다가 다시 가져와도 데이터가 유지됨(왕복)입니다. 가져오기(import)만 되는가, 내보내기(export)도 되는가, 왕복(round trip) 시 무엇이 남는가를 확인합니다.  
  
기억 팁: 갔다 와도 그대로.  
  
다시 볼 곳: 레슨 「도구 호환성: 'USD 지원'을 넘어서」 1단계 '데이터 방향', 시험 영어

</details>

### Q-D4-135 · 4.4 · Beginner · 기억 · doc-verified

Which call bakes all arcs into one layer, keeping only the selected variant's contents?

> 모든 아크를 풀어 한 레이어로 굽고, 선택된 배리언트 내용만 남기는 호출은 무엇입니까?

- **A.** Stage.Flatten() ✅
  - [정답] Stage.Flatten()은 모든 아크를 풀어 합성 결과를 한 레이어로 굽고, 지금 선택된 배리언트의 내용만 남깁니다.
- **B.** FlattenLayerStack()
  - [오답 · 함정: 레이어 스택만] 서브레이어만 합치고 다른 아크는 유지합니다. 정답의 근거: 아크 전부 굽기 = Stage.Flatten()입니다.
- **C.** Stage.Reload()
  - [오답 · 함정: 다시 읽기] 파일을 다시 읽을 뿐입니다. 정답의 근거: 아크 전부 굽기 = Stage.Flatten()입니다.
- **D.** Layer.Export()
  - [오답 · 함정: 레이어 저장] 레이어 하나를 저장할 뿐 합성 결과를 굽지 않습니다.

<details><summary>종합 해설</summary>

정답: A. 아크 전부 굽기 = Stage.Flatten()입니다.  
  
왜 그런가요?  
Stage.Flatten()은 모든 아크를 풀어 합성 결과를 한 레이어로 굽습니다. 레퍼런스와 배리언트 세트가 사라지고 지금 선택된 배리언트의 내용만 남습니다.  
  
기억 팁: 통째로 굽기.  
  
다시 볼 곳: 레슨 「도구 호환성: 'USD 지원'을 넘어서」 5단계 '두 가지 평탄화'

</details>

### Q-D4-136 · 4.4 · Beginner · 기억 · doc-verified

Which call merges only the sublayers, leaving references and variant sets intact?

> 서브레이어만 합치고 레퍼런스와 배리언트 세트는 그대로 두는 호출은 무엇입니까?

- **A.** UsdUtils.FlattenLayerStack() ✅
  - [정답] UsdUtils.FlattenLayerStack()은 서브레이어(레이어 스택)만 한 레이어로 합치고 레퍼런스·페이로드·배리언트 세트는 그대로 둡니다.
- **B.** Usd.Stage.Flatten()
  - [오답 · 함정: 전체 평탄화] 모든 아크를 풀어 배리언트 세트가 사라집니다. 정답의 근거: 서브레이어만 = FlattenLayerStack()입니다.
- **C.** Sdf.Layer.TransferContent()
  - [오답 · 함정: 복사] 다른 레이어 내용을 그대로 복사할 뿐 레이어 스택을 합치지 않습니다.
- **D.** Usd.Stage.ExportToString()
  - [오답 · 함정: 텍스트 출력] 합성 결과를 평탄화한 텍스트로 내보내며 배리언트 세트를 남기지 않습니다.

<details><summary>종합 해설</summary>

정답: A. 서브레이어만 = FlattenLayerStack()입니다.  
  
왜 그런가요?  
UsdUtils.FlattenLayerStack()은 서브레이어(레이어 스택)만 한 레이어로 합치고, 레퍼런스·페이로드·배리언트 세트 같은 다른 아크는 그대로 둡니다.  
  
기억 팁: 층만 합치고 연결은 둔다.  
  
다시 볼 곳: 레슨 「도구 호환성: 'USD 지원'을 넘어서」 5단계 '두 가지 평탄화'

</details>

### Q-D4-137 · 4.4 · Beginner · 이해 · doc-verified

In the used-car analogy, what does 'it starts fine' correspond to for a USD tool?

> 중고차 비유에서 '시동이 잘 걸린다'는 USD 툴의 무엇에 해당합니까?

- **A.** The file opened once / 파일이 한 번 열렸다 ✅
  - [정답] 파일을 한 번 열어 화면에 보였다는 것은 관찰 하나일 뿐입니다. 항목별 점검표가 필요합니다.
- **B.** A passed acceptance plan / 통과한 수용 계획
  - [오답 · 함정: 반대] 수용 계획 통과는 항목별 점검을 마친 것입니다. 정답의 근거: 한 번 열림 = 관찰 하나입니다.
- **C.** A verified round trip / 검증을 마친 왕복 결과
  - [오답 · 함정: 반대] 왕복 검증은 별도 항목입니다. 정답의 근거: 한 번 열림 = 관찰 하나입니다.
- **D.** Physics data preserved / 물리 데이터 보존
  - [오답 · 함정: 반대] 그것은 항목별 확인 결과입니다. 정답의 근거: 한 번 열림 = 관찰 하나입니다.

<details><summary>종합 해설</summary>

정답: A. 한 번 열림 = 관찰 하나입니다.  
  
왜 그런가요?  
중고차를 살 때 '시동 걸려요'만 듣고 사지 않습니다. 파일을 한 번 열어 화면에 보였다는 것은 '관찰 하나'일 뿐입니다.  
  
기억 팁: 시동 ≠ 차 상태 전부.  
  
다시 볼 곳: 레슨 「도구 호환성: 'USD 지원'을 넘어서」 6단계 '열린다 ≠ 호환된다', 쉬운 비유: 중고차 점검표

</details>

### Q-D4-138 · 4.4 · Beginner · 기억 · doc-verified

What are 'acceptance criteria' in a compatibility plan?

> 호환성 계획에서 'acceptance criteria'는 무엇입니까?

- **A.** The installer's system needs / 설치 프로그램 요구 사양
  - [오답 · 함정: 사양] 설치 사양이 아닙니다. 정답의 근거: acceptance criteria = 통과 기준입니다.
- **B.** The tool's license agreement / 툴의 라이선스 동의서
  - [오답 · 함정: 법률] 라이선스 문서가 아닙니다. 정답의 근거: acceptance criteria = 통과 기준입니다.
- **C.** A list of the vendor's clients / 벤더의 고객 목록
  - [오답 · 함정: 영업] 영업 자료가 아닙니다. 정답의 근거: acceptance criteria = 통과 기준입니다.
- **D.** Pass conditions for each test / 각 시험의 통과 기준 ✅
  - [정답] acceptance criteria는 수용(통과) 기준입니다. 항목별 테스트 케이스를 통과 기준과 함께 확인합니다.

<details><summary>종합 해설</summary>

정답: D. acceptance criteria = 통과 기준입니다.  
  
왜 그런가요?  
acceptance criteria는 수용(통과) 기준입니다. 위 항목별 테스트 케이스를 만들어 통과 기준과 함께 확인해야 호환성을 말할 수 있습니다.  
  
기억 팁: 합격선.  
  
다시 볼 곳: 레슨 「도구 호환성: 'USD 지원'을 넘어서」 시험 영어

</details>

### Q-D4-139 · 4.4 · Beginner · 기억 · doc-verified

Under 'materials' in a compatibility checklist, what should be checked?

> 호환성 점검표의 '재질' 항목에서는 무엇을 확인해야 합니까?

- **A.** Rigid bodies and joints / 리지드 바디와 조인트
  - [오답 · 함정: 물리] 그것은 물리 항목입니다. 정답의 근거: 재질 = 어떤 셰이딩을 이해하는지입니다.
- **B.** Only the mesh polygon count / 메시 폴리곤 수만
  - [오답 · 함정: 지오메트리] 그것은 지오메트리 항목입니다. 정답의 근거: 재질 = 어떤 셰이딩을 이해하는지입니다.
- **C.** Which shading it understands / 이해하는 셰이딩 ✅
  - [정답] 재질은 UsdPreviewSurface, MDL 등 어떤 셰이딩을 이해하는가를 확인합니다.
- **D.** Time samples and skeletons / 타임 샘플과 스켈레톤
  - [오답 · 함정: 애니메이션] 그것은 애니메이션 항목입니다. 정답의 근거: 재질 = 어떤 셰이딩을 이해하는지입니다.

<details><summary>종합 해설</summary>

정답: C. 재질 = 어떤 셰이딩을 이해하는지입니다.  
  
왜 그런가요?  
지오메트리(메시, 노멀, UV, 서브디비전), 재질(UsdPreviewSurface, MDL 등 어떤 셰이딩을 이해하는가), 애니메이션(타임 샘플, 스켈레톤), 물리(UsdPhysics 리지드 바디, 조인트)를 각각 확인합니다.  
  
기억 팁: 재질 = 셰이딩 언어.  
  
다시 볼 곳: 레슨 「도구 호환성: 'USD 지원'을 넘어서」 3단계 '지오메트리, 재질, 애니메이션, 물리'

</details>

### Q-D4-140 · 4.4 · Beginner · 기억 · doc-verified

What does 'flatten' mean in tool documentation?

> 툴 문서에서 'flatten'은 무슨 뜻입니까?

- **A.** Remove every texture file / 모든 텍스처 파일 삭제
  - [오답 · 함정: 삭제] 텍스처 삭제가 아닙니다. 정답의 근거: flatten = 하나의 레이어로 굽기입니다.
- **B.** Make all geometry planar / 모든 형상을 평면으로
  - [오답 · 함정: 직역] 형상을 납작하게 만드는 것이 아닙니다. 정답의 근거: flatten = 하나의 레이어로 굽기입니다.
- **C.** Bake layers, arcs into one / 하나로 굽기 ✅
  - [정답] flatten은 평탄화, 즉 여러 레이어·아크를 한 레이어로 굽는 것입니다.
- **D.** Lower the image contrast / 이미지 대비 낮추기
  - [오답 · 함정: 이미지] 이미지 처리와 관계없습니다. 정답의 근거: flatten = 하나의 레이어로 굽기입니다.

<details><summary>종합 해설</summary>

정답: C. flatten = 하나의 레이어로 굽기입니다.  
  
왜 그런가요?  
flatten은 평탄화(여러 레이어·아크를 한 레이어로 굽기)입니다. 서브레이어/레퍼런스/배리언트 구조를 유지하는가, 하나로 평탄화(flatten)하는가를 확인합니다.  
  
기억 팁: 여러 장을 한 장으로.  
  
다시 볼 곳: 레슨 「도구 호환성: 'USD 지원'을 넘어서」 2단계 '컴포지션 보존', 시험 영어

</details>

### Q-D4-141 · 4.4 · Intermediate · 분석 · doc-verified

A DCC reads USD well but saves only to its own format and FBX. How should the pipeline plan treat it?

> 어떤 DCC가 USD를 잘 읽지만 자체 포맷과 FBX로만 저장합니다. 파이프라인 계획에서 어떻게 다뤄야 합니까?

- **A.** Import only; no export/round trip / 가져오기 전용, 내보내기·왕복 없음 ✅
  - [정답] USD를 잘 읽지만 자기 포맷과 FBX로만 저장한다면 가져오기만 지원하는 것이므로, USD 내보내기와 왕복은 없다고 보고 계획합니다.
- **B.** Full USD support in both ways / 양방향 완전한 USD 지원
  - [오답 · 함정: 과신] 내보내기를 지원하지 않습니다. 정답의 근거: import ≠ export/왕복입니다.
- **C.** Export only; it can't read USD / 내보내기 전용, USD를 못 읽음
  - [오답 · 함정: 반대] 읽기는 됩니다. 정답의 근거: import ≠ export/왕복입니다.
- **D.** Round trip works through FBX / FBX를 거쳐 왕복이 된다
  - [오답 · 함정: 우회 과신] FBX 경유는 USD 왕복이 아닙니다. 정답의 근거: import ≠ export/왕복입니다.

<details><summary>종합 해설</summary>

정답: A. import ≠ export/왕복입니다.  
  
왜 그런가요?  
USD를 잘 읽지만 자기 포맷과 FBX로만 저장한다면 가져오기만 지원하는 것이므로, USD 내보내기와 왕복은 없다고 보고 계획합니다.  
  
기억 팁: 읽기만 되는 사전.  
  
다시 볼 곳: 레슨 「도구 호환성: 'USD 지원'을 넘어서」 1단계 '데이터 방향'

</details>

### Q-D4-142 · 4.4 · Intermediate · 적용 · doc-verified

Downstream teams must keep switching a robot's gripper variant. Which flattening option is acceptable before handoff?

> 하위 팀이 로봇 그리퍼 배리언트를 계속 바꿔야 합니다. 핸드오프 전에 허용되는 평탄화 방식은 무엇입니까?

- **A.** Export to an OBJ file / OBJ 메시 파일 형식으로 내보내기
  - [오답 · 함정: 포맷 변환] 배리언트 구조가 남지 않습니다. 정답의 근거: 배리언트를 지키려면 FlattenLayerStack입니다.
- **B.** Stage.Flatten()
  - [오답 · 함정: 전체 평탄화] 배리언트 세트가 사라져 전환할 수 없습니다. 정답의 근거: 배리언트를 지키려면 FlattenLayerStack입니다.
- **C.** FlattenLayerStack() ✅
  - [정답] FlattenLayerStack()은 서브레이어만 합치고 배리언트 세트를 그대로 둡니다. 하위 팀이 배리언트를 계속 바꿔야 한다면 Stage.Flatten()은 맞지 않습니다.
- **D.** Bake to an image / 이미지로 굽기
  - [오답 · 함정: 렌더] 데이터가 남지 않습니다. 정답의 근거: 배리언트를 지키려면 FlattenLayerStack입니다.

<details><summary>종합 해설</summary>

정답: C. 배리언트를 지키려면 FlattenLayerStack입니다.  
  
왜 그런가요?  
UsdUtils.FlattenLayerStack()은 서브레이어(레이어 스택)만 한 레이어로 합치고, 레퍼런스·페이로드·배리언트 세트 같은 다른 아크는 그대로 둡니다. 하위 팀이 배리언트를 계속 바꿔야 한다면 앞의 방식은 맞지 않습니다.  
  
기억 팁: 층만 합치고 옵션은 남긴다.  
  
다시 볼 곳: 레슨 「도구 호환성: 'USD 지원'을 넘어서」 5단계 '두 가지 평탄화'

</details>

### Q-D4-143 · 4.4 · Intermediate · 분석 · doc-verified

A trial import of a sample robot looked fine on screen, so the lead declares the tool 'USD compatible'. What is missing?

> 샘플 로봇을 시험 삼아 가져왔더니 화면에 잘 보여 리드가 툴을 'USD 호환'이라고 선언합니다. 무엇이 빠졌습니까?

- **A.** A larger sample file / 더 큰 크기의 샘플 파일
  - [오답 · 함정: 규모] 크기보다 항목별 검증이 필요합니다. 정답의 근거: 열림은 관찰, 호환은 테스트입니다.
- **B.** Item-by-item test cases / 항목별 테스트 케이스 ✅
  - [정답] 파일이 한 번 열렸다는 것은 관찰 하나일 뿐, 항목별 테스트 케이스를 통과해야 호환성을 말할 수 있습니다.
- **C.** A second screenshot / 두 번째 스크린샷
  - [오답 · 함정: 관찰 반복] 관찰을 늘려도 항목 검증은 아닙니다. 정답의 근거: 열림은 관찰, 호환은 테스트입니다.
- **D.** A vendor's endorsement / 벤더의 보증
  - [오답 · 함정: 권위] 보증은 테스트를 대신하지 않습니다. 정답의 근거: 열림은 관찰, 호환은 테스트입니다.

<details><summary>종합 해설</summary>

정답: B. 열림은 관찰, 호환은 테스트입니다.  
  
왜 그런가요?  
파일이 한 번 열렸다는 것은 관찰 하나일 뿐, 항목별 테스트 케이스를 통과해야 호환성을 말할 수 있습니다.  
  
기억 팁: 한 번 시동 ≠ 점검 완료.  
  
다시 볼 곳: 레슨 「도구 호환성: 'USD 지원'을 넘어서」 핵심 먼저: 3줄 요약

</details>

### Q-D4-144 · 4.4 · Intermediate · 적용 · doc-verified

A studio's pipeline relies on custom 'sss:' properties the new tool doesn't understand. Which checklist item matters most?

> 스튜디오 파이프라인이 새 툴이 이해하지 못하는 커스텀 'sss:' 프로퍼티에 의존합니다. 가장 중요한 점검 항목은 무엇입니까?

- **A.** Color theme of the interface / 인터페이스 색상 테마
  - [오답 · 함정: 무관] 데이터 보존과 관계없습니다. 정답의 근거: 모르는 데이터를 지우지 않는지 봅니다.
- **B.** Rendering speed of the viewport / 뷰포트 렌더 속도
  - [오답 · 함정: 성능] 데이터 보존과 관계없습니다. 정답의 근거: 모르는 데이터를 지우지 않는지 봅니다.
- **C.** Number of supported languages / 지원 언어 수
  - [오답 · 함정: 무관] 데이터 보존과 관계없습니다. 정답의 근거: 모르는 데이터를 지우지 않는지 봅니다.
- **D.** Pass-through of unknown data / 모르는 데이터의 보존 ✅
  - [정답] 이해하지 못하는 커스텀 프로퍼티·메타데이터를 그대로 보존하는지 확인합니다.

<details><summary>종합 해설</summary>

정답: D. 모르는 데이터를 지우지 않는지 봅니다.  
  
왜 그런가요?  
이해하지 못하는 커스텀 프로퍼티·메타데이터를 그대로 보존하는지 확인합니다. 점검 항목은 우리 하위 파이프라인이 실제로 기대는 데이터와 기능(예: 배리언트 전환, 커스텀 데이터)에서 고릅니다.  
  
기억 팁: 모르는 칸도 지우지 않기.  
  
다시 볼 곳: 레슨 「도구 호환성: 'USD 지원'을 넘어서」 4단계 '커스텀 데이터와 버전', 6단계 '열린다 ≠ 호환된다'

</details>

### Q-D4-145 · 4.4 · Intermediate · 분석 · doc-verified

A tool always flattens imported USD into one layer before saving. Why is it hard to fit into a team-layer workflow?

> 어떤 툴은 가져온 USD를 저장 전에 항상 한 레이어로 평탄화합니다. 왜 팀별 레이어 흐름에 넣기 어렵습니까?

- **A.** It loses the layer structure / 레이어 구조를 잃는다 ✅
  - [정답] 평탄화해 버리는 툴은 서브레이어/레퍼런스/배리언트 구조를 유지하지 못해 팀별 레이어 작업 흐름에 넣기 어렵습니다.
- **B.** Flattened files can't be opened / 평탄화 파일은 열리지 않는다
  - [오답 · 함정: 열기 불가] 열리지만 구조가 사라집니다. 정답의 근거: 평탄화는 팀별 레이어 구조를 없앱니다.
- **C.** It makes files read-only / 파일을 읽기 전용으로 만든다
  - [오답 · 함정: 잠금] 잠금 문제가 아닙니다. 정답의 근거: 평탄화는 팀별 레이어 구조를 없앱니다.
- **D.** It doubles the polygon count / 폴리곤 수를 두 배로 만든다
  - [오답 · 함정: 형상] 형상 변화가 아닙니다. 정답의 근거: 평탄화는 팀별 레이어 구조를 없앱니다.

<details><summary>종합 해설</summary>

정답: A. 평탄화는 팀별 레이어 구조를 없앱니다.  
  
왜 그런가요?  
서브레이어/레퍼런스/배리언트 구조를 유지하는가, 하나로 평탄화(flatten)하는가를 확인합니다. 평탄화해 버리는 툴은 팀별 레이어 작업 흐름에 넣기 어렵습니다.  
  
기억 팁: 층을 없애면 팀 분업이 깨진다.  
  
다시 볼 곳: 레슨 「도구 호환성: 'USD 지원'을 넘어서」 2단계 '컴포지션 보존'

</details>

### Q-D4-146 · 4.4 · Intermediate · 적용 · doc-verified

A robotics team evaluates a simulator. Which checklist item is essential for them in particular?

> 로보틱스 팀이 시뮬레이터를 평가합니다. 특히 이 팀에게 필수인 점검 항목은 무엇입니까?

- **A.** Film-grain post effects / 필름 그레인 후처리
  - [오답 · 함정: 무관] 시뮬레이션과 관계없습니다. 정답의 근거: 하위 파이프라인이 기대는 항목을 고릅니다.
- **B.** Subdivision crease quality / 서브디비전 크리스 품질
  - [오답 · 함정: 형상 세부] 로봇 시뮬레이션의 핵심이 아닙니다. 정답의 근거: 하위 파이프라인이 기대는 항목을 고릅니다.
- **C.** Hair grooming support / 헤어 그루밍 지원
  - [오답 · 함정: 무관] 로봇 시뮬레이션과 관계없습니다. 정답의 근거: 하위 파이프라인이 기대는 항목을 고릅니다.
- **D.** UsdPhysics bodies, joints / 물리 바디·조인트 ✅
  - [정답] 물리(UsdPhysics 리지드 바디, 조인트) 항목을 확인해야 합니다. 점검 항목은 하위 파이프라인이 실제로 기대는 데이터에서 고릅니다.

<details><summary>종합 해설</summary>

정답: D. 하위 파이프라인이 기대는 항목을 고릅니다.  
  
왜 그런가요?  
물리(UsdPhysics 리지드 바디, 조인트)를 각각 확인합니다. 점검 항목은 우리 하위 파이프라인이 실제로 기대는 데이터와 기능(예: 배리언트 전환, 커스텀 데이터)에서 고릅니다.  
  
기억 팁: 로봇에겐 관절이 핵심.  
  
다시 볼 곳: 레슨 「도구 호환성: 'USD 지원'을 넘어서」 3단계 '지오메트리, 재질, 애니메이션, 물리', 6단계 '열린다 ≠ 호환된다'

</details>

### Q-D4-147 · 4.4 · Intermediate · 분석 · doc-verified

A colleague says 'Flatten keeps every variant so downstream can still choose'. What's wrong?

> 동료가 'Flatten은 모든 배리언트를 남기니 하위 팀이 계속 고를 수 있다'고 말합니다. 무엇이 틀렸습니까?

- **A.** Flatten keeps references only / Flatten은 레퍼런스만 남긴다
  - [오답 · 함정: 반대] 레퍼런스도 사라집니다. 정답의 근거: Flatten 뒤에는 선택된 배리언트만 남습니다.
- **B.** Flatten deletes the whole prim / Flatten은 프림 전체를 지운다
  - [오답 · 함정: 과장] 프림은 남고 배리언트 세트만 사라집니다. 정답의 근거: Flatten 뒤에는 선택된 배리언트만 남습니다.
- **C.** Only the selected variant remains / 선택된 배리언트만 남는다 ✅
  - [정답] Stage.Flatten()은 레퍼런스와 배리언트 세트를 없애고 지금 선택된 배리언트의 내용만 남깁니다.
- **D.** Flatten only works on .usdc / Flatten은 .usdc에서만 동작
  - [오답 · 함정: 포맷] 포맷과 관계없습니다. 정답의 근거: Flatten 뒤에는 선택된 배리언트만 남습니다.

<details><summary>종합 해설</summary>

정답: C. Flatten 뒤에는 선택된 배리언트만 남습니다.  
  
왜 그런가요?  
Stage.Flatten()은 모든 아크를 풀어 합성 결과를 한 레이어로 굽습니다. 레퍼런스와 배리언트 세트가 사라지고 지금 선택된 배리언트의 내용만 남습니다.  
  
기억 팁: 고른 옷만 남는다.  
  
다시 볼 곳: 레슨 「도구 호환성: 'USD 지원'을 넘어서」 5단계 '두 가지 평탄화'

</details>

### Q-D4-148 · 4.4 · Intermediate · 적용 · doc-verified

Before adopting a tool, which question about versions should be answered?

> 툴을 도입하기 전에 버전에 관해 답해야 할 질문은 무엇입니까?

- **A.** How many releases per year / 연간 릴리스 횟수
  - [오답 · 함정: 빈도] 횟수보다 기준 버전이 중요합니다. 정답의 근거: USD·스키마 버전 기준을 확인합니다.
- **B.** How old the vendor company is / 벤더 회사 설립 연도
  - [오답 · 함정: 무관] 회사 연혁은 호환 기준이 아닙니다. 정답의 근거: USD·스키마 버전 기준을 확인합니다.
- **C.** Which OS version the PM uses / PM이 쓰는 OS 버전
  - [오답 · 함정: 무관] 개인 환경은 기준이 아닙니다. 정답의 근거: USD·스키마 버전 기준을 확인합니다.
- **D.** Its USD/schema version / USD·스키마 버전 기준 ✅
  - [정답] 어떤 USD 버전/스키마 버전 기준인지도 확인합니다. USD·스키마 버전 기준을 확인합니다.

<details><summary>종합 해설</summary>

정답: D. USD·스키마 버전 기준을 확인합니다.  
  
왜 그런가요?  
이해하지 못하는 커스텀 프로퍼티·메타데이터를 그대로 보존하는지 확인합니다. 어떤 USD 버전/스키마 버전 기준인지도 확인합니다.  
  
기억 팁: 몇 년식 규격인가.  
  
다시 볼 곳: 레슨 「도구 호환성: 'USD 지원'을 넘어서」 4단계 '커스텀 데이터와 버전'

</details>

### Q-D4-149 · 4.4 · Intermediate · 분석 · doc-verified

Which pair of checklist items best tells you whether a tool fits a layered, variant-driven pipeline?

> 툴이 레이어·배리언트 중심 파이프라인에 맞는지 가장 잘 알려 주는 점검 항목 쌍은 무엇입니까?

- **A.** Splash screen and icon set / 시작 화면과 아이콘 세트
  - [오답 · 함정: 무관] 흐름 적합성과 관계없습니다. 정답의 근거: 구조 보존과 방향이 핵심입니다.
- **B.** Composition and direction / 구조 보존과 방향 ✅
  - [정답] 서브레이어/레퍼런스/배리언트 구조 유지 여부와 import·export·왕복 여부가 레이어 중심 흐름 적합성을 좌우합니다.
- **C.** Installer size and font / 설치 파일 크기와 글꼴
  - [오답 · 함정: 무관] 흐름 적합성과 관계없습니다. 정답의 근거: 구조 보존과 방향이 핵심입니다.
- **D.** Hotkeys and menu colors / 단축키와 메뉴 색상
  - [오답 · 함정: 무관] 흐름 적합성과 관계없습니다. 정답의 근거: 구조 보존과 방향이 핵심입니다.

<details><summary>종합 해설</summary>

정답: B. 구조 보존과 방향이 핵심입니다.  
  
왜 그런가요?  
가져오기(import)만 되는가, 내보내기(export)도 되는가, 왕복(round trip) 시 무엇이 남는가를 확인합니다. 서브레이어/레퍼런스/배리언트 구조를 유지하는가, 하나로 평탄화(flatten)하는가를 확인합니다.  
  
기억 팁: 구조와 방향.  
  
다시 볼 곳: 레슨 「도구 호환성: 'USD 지원'을 넘어서」 1단계 '데이터 방향', 2단계 '컴포지션 보존'

</details>

### Q-D4-150 · 4.4 · Advanced · 분석 · 심화 · code-verified

A handoff script compares two flattening calls on a shot whose robot has a 'grip' variant set (selection 'two'). What does this code print?

> 핸드오프 스크립트가 로봇에 'grip' 배리언트 세트(선택 'two')가 있는 샷에서 두 평탄화 호출을 비교합니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf, UsdUtils
base = Sdf.Layer.CreateAnonymous("base.usda")
asset = Usd.Stage.Open(base)
robot = asset.DefinePrim("/Robot")
grip = robot.GetVariantSets().AddVariantSet("grip")
for v in ["two", "three"]:
    grip.AddVariant(v); grip.SetVariantSelection(v)
    with grip.GetVariantEditContext():
        asset.DefinePrim(f"/Robot/Finger_{v}")
grip.SetVariantSelection("two")
shot = Usd.Stage.CreateInMemory()
shot.GetRootLayer().subLayerPaths.append(Sdf.Layer.CreateAnonymous("top.usda").identifier)
shot.GetRootLayer().subLayerPaths.append(base.identifier)
baked_layer = shot.Flatten(); merged_layer = UsdUtils.FlattenLayerStack(shot)
baked = baked_layer.GetPrimAtPath("/Robot"); merged = merged_layer.GetPrimAtPath("/Robot")
print(list(baked.variantSets.keys()), [c.name for c in baked.nameChildren], list(merged.variantSets.keys()))
```

- **A.** [] ['Finger_two', 'Finger_three'] []
  - [오답 · 함정: 둘 다 착각] 선택된 배리언트만 남고, FlattenLayerStack은 세트를 유지합니다.
- **B.** ['grip'] ['Finger_two'] ['grip']
  - [오답 · 함정: Flatten 유지 착각] Stage.Flatten()은 배리언트 세트를 남기지 않습니다.
- **C.** [] ['Finger_two'] ['grip'] ✅
  - [정답] Stage.Flatten()은 배리언트 세트를 없애고 선택된 two의 자식만 남기며, FlattenLayerStack()은 서브레이어만 합쳐 grip 배리언트 세트를 유지합니다.
- **D.** [] ['Finger_three'] ['grip']
  - [오답 · 함정: 선택 혼동] 선택은 two였습니다. 정답의 근거: Flatten은 선택만 남기고, FlattenLayerStack은 세트를 지킵니다.

<details><summary>종합 해설</summary>

정답: C. Flatten은 선택만 남기고, FlattenLayerStack은 세트를 지킵니다.  
  
왜 그런가요?  
Stage.Flatten()은 아크를 모두 풀어 굽고, FlattenLayerStack()은 서브레이어만 합칩니다. Stage.Flatten()은 레퍼런스와 배리언트 세트가 사라지고 지금 선택된 배리언트의 내용만 남습니다.  
  
기억 팁: 통째 굽기 vs 층만 합치기.  
  
다시 볼 곳: 레슨 「도구 호환성: 'USD 지원'을 넘어서」 5단계 '두 가지 평탄화', 핵심 먼저: 3줄 요약

</details>

### Q-D4-151 · 4.4 · Advanced · 분석 · 심화 · code-verified

A cell references a part asset. A tool offers both flatten modes. What does this code print?

> 셀이 부품 에셋을 레퍼런스합니다. 툴이 두 평탄화 방식을 모두 제공합니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf, UsdUtils
part = Sdf.Layer.CreateAnonymous("part.usda")
lib = Usd.Stage.Open(part)
lib.SetDefaultPrim(lib.DefinePrim("/Part")); lib.DefinePrim("/Part/Bolt")
line = Usd.Stage.CreateInMemory()
line.DefinePrim("/Cell/Part").GetReferences().AddReference(part.identifier)
baked = line.Flatten(); merged = UsdUtils.FlattenLayerStack(line)
print(len(baked.GetPrimAtPath("/Cell/Part").referenceList.prependedItems),
      len(merged.GetPrimAtPath("/Cell/Part").referenceList.prependedItems),
      baked.GetPrimAtPath("/Cell/Part/Bolt") is not None)
```

- **A.** 1 1 True
  - [오답 · 함정: Flatten 유지 착각] Stage.Flatten()은 레퍼런스를 남기지 않습니다.
- **B.** 0 1 True ✅
  - [정답] Stage.Flatten()은 레퍼런스를 풀어 0개로 만들되 내용(Bolt)은 구워 넣고, FlattenLayerStack()은 레퍼런스 1개를 그대로 둡니다.
- **C.** 0 0 True
  - [오답 · 함정: 둘 다 제거 착각] FlattenLayerStack은 레퍼런스를 유지합니다.
- **D.** 0 1 False
  - [오답 · 함정: 내용 소실 착각] Flatten은 레퍼런스 내용을 구워 넣으므로 Bolt가 남습니다.

<details><summary>종합 해설</summary>

정답: B. Flatten은 레퍼런스를 굽고, FlattenLayerStack은 남깁니다.  
  
왜 그런가요?  
UsdUtils.FlattenLayerStack()은 서브레이어(레이어 스택)만 한 레이어로 합치고, 레퍼런스·페이로드·배리언트 세트 같은 다른 아크는 그대로 둡니다. Stage.Flatten()은 모든 아크를 풀어 합성 결과를 한 레이어로 굽습니다.  
  
기억 팁: 연결을 풀까, 둘까.  
  
다시 볼 곳: 레슨 「도구 호환성: 'USD 지원'을 넘어서」 5단계 '두 가지 평탄화'

</details>

### Q-D4-152 · 4.4 · Advanced · 분석 · doc-verified

Write an acceptance plan for a new review tool used by a team that switches variants and stores sss: data. Which plan follows the lesson?

> 배리언트를 전환하고 sss: 데이터를 저장하는 팀이 쓸 새 리뷰 툴의 수용 계획을 세웁니다. 레슨을 따르는 계획은 무엇입니까?

- **A.** Open one sample and look / 샘플 하나를 열어 보기
  - [오답 · 함정: 관찰 하나] 한 번 열림은 관찰 하나일 뿐입니다. 정답의 근거: 팀이 기대는 기능으로 테스트를 고릅니다.
- **B.** Variants, sss: data, direction / 배리언트·sss:·방향 시험 ✅
  - [정답] 점검 항목은 하위 파이프라인이 실제로 기대는 데이터와 기능(배리언트 전환, 커스텀 데이터)에서 고르고, 데이터 방향도 확인합니다.
- **C.** Trust the vendor's USD logo / 벤더의 USD 로고를 신뢰
  - [오답 · 함정: 권위] 'USD 지원'은 너무 모호합니다. 정답의 근거: 팀이 기대는 기능으로 테스트를 고릅니다.
- **D.** Test hair and film grain only / 헤어와 필름 그레인만 시험
  - [오답 · 함정: 엉뚱한 항목] 팀이 기대는 기능이 아닙니다. 정답의 근거: 팀이 기대는 기능으로 테스트를 고릅니다.

<details><summary>종합 해설</summary>

정답: B. 팀이 기대는 기능으로 테스트를 고릅니다.  
  
왜 그런가요?  
점검 항목은 우리 하위 파이프라인이 실제로 기대는 데이터와 기능(예: 배리언트 전환, 커스텀 데이터)에서 고릅니다. 파일을 한 번 열어 화면에 보였다는 것은 '관찰 하나'일 뿐입니다.  
  
기억 팁: 우리 점검표로 시험.  
  
다시 볼 곳: 레슨 「도구 호환성: 'USD 지원'을 넘어서」 6단계 '열린다 ≠ 호환된다'

</details>

### Q-D4-153 · 4.4 · Advanced · 분석 · doc-verified

Tool A imports USD and exports flattened USD. Tool B imports and exports while keeping sublayers and variants, but drops unknown metadata. Your pipeline needs variants and sss: metadata. Which conclusion is right?

> 툴 A는 USD를 가져오고 평탄화된 USD로 내보냅니다. 툴 B는 서브레이어·배리언트를 유지하며 가져오고 내보내지만 모르는 메타데이터를 버립니다. 파이프라인에는 배리언트와 sss: 메타데이터가 필요합니다. 맞는 결론은 무엇입니까?

- **A.** Both pass; both support USD / 둘 다 합격, 둘 다 USD 지원
  - [오답 · 함정: 모호한 지원] 'USD 지원'만으로는 판단할 수 없습니다. 정답의 근거: 필요 항목 하나라도 빠지면 불합격입니다.
- **B.** A passes; it exports USD / A 합격, USD를 내보낸다
  - [오답 · 함정: 방향만] 평탄화로 배리언트를 잃습니다. 정답의 근거: 필요 항목 하나라도 빠지면 불합격입니다.
- **C.** B passes; it keeps layers / B 합격, 레이어를 유지한다
  - [오답 · 함정: 구조만] 커스텀 데이터 보존 항목에서 실패합니다. 정답의 근거: 필요 항목 하나라도 빠지면 불합격입니다.
- **D.** Neither passes as-is / 그대로는 둘 다 불합격 ✅
  - [정답] A는 평탄화로 배리언트를 잃고, B는 커스텀 메타데이터를 보존하지 못합니다. 항목별 기준으로 보면 둘 다 그대로는 통과하지 못합니다.

<details><summary>종합 해설</summary>

정답: D. 필요 항목 하나라도 빠지면 불합격입니다.  
  
왜 그런가요?  
서브레이어/레퍼런스/배리언트 구조를 유지하는가, 하나로 평탄화(flatten)하는가를 확인합니다. 이해하지 못하는 커스텀 프로퍼티·메타데이터를 그대로 보존하는지 확인합니다.  
  
기억 팁: 점검표 전 항목 통과해야.  
  
다시 볼 곳: 레슨 「도구 호환성: 'USD 지원'을 넘어서」 2단계 '컴포지션 보존', 4단계 '커스텀 데이터와 버전'

</details>

### Q-D4-154 · 4.5 · Beginner · 이해 · doc-verified

A partner insists interoperability means 'every bit of data round-trips perfectly'. How does the lesson define it?

> 협력사가 상호운용성이란 '모든 데이터가 완벽히 왕복되는 것'이라고 주장합니다. 레슨은 어떻게 정의합니까?

- **A.** All tools share one file format / 모든 툴이 한 파일 포맷 공유
  - [오답 · 함정: 포맷 통일] 포맷 통일이 정의가 아닙니다. 정답의 근거: 필요한 데이터가 살아남는 것입니다.
- **B.** Every byte round-trips unchanged / 모든 바이트가 그대로 왕복
  - [오답 · 함정: 완벽 왕복] 완벽한 왕복을 요구하지 않습니다. 정답의 근거: 필요한 데이터가 살아남는 것입니다.
- **C.** Needed data survives per consumer / 소비자별 필요 데이터가 살아남음 ✅
  - [정답] 상호운용성은 모든 데이터의 완벽한 왕복이 아니라, 소비자마다 필요한 데이터가 살아남는 것입니다.
- **D.** Data is converted once, forever / 데이터를 한 번만 영구 변환
  - [오답 · 함정: 일회 변환] 소비자마다 기준이 다릅니다. 정답의 근거: 필요한 데이터가 살아남는 것입니다.

<details><summary>종합 해설</summary>

정답: C. 필요한 데이터가 살아남는 것입니다.  
  
왜 그런가요?  
상호운용성은 모든 데이터의 완벽한 왕복이 아니라, 소비자마다 필요한 데이터가 살아남는 것입니다. 각 경계에서 '무엇이 반드시 살아남아야 하는가'를 정하는 것에서 시작합니다.  
  
기억 팁: 통역은 핵심을 옮긴다.  
  
다시 볼 곳: 레슨 「상호운용성과 데이터 교환」 1단계 '상호운용성이란', 핵심 먼저: 3줄 요약

</details>

### Q-D4-155 · 4.5 · Beginner · 기억 · doc-verified

A converter spec has a row 'gearbox_asm (assembly, 14 parts) → ?'. Following the lesson's mapping example, what goes in the USD column?

> 변환기 명세서에 'gearbox_asm(어셈블리, 파트 14개) → ?' 행이 있습니다. 레슨의 매핑 예시대로라면 USD 칸에는 무엇이 들어갑니까?

- **A.** A texture asset / 텍스처 에셋 파일
  - [오답 · 함정: 무관] 어셈블리는 구조입니다. 정답의 근거: 어셈블리 → Xform 계층입니다.
- **B.** A single Mesh prim / Mesh 프림 하나
  - [오답 · 함정: 파트 혼동] Mesh는 파트에 대응합니다. 정답의 근거: 어셈블리 → Xform 계층입니다.
- **C.** A joint prim only / 조인트 프림 하나
  - [오답 · 함정: 조인트 혼동] 조인트는 따로 대응합니다. 정답의 근거: 어셈블리 → Xform 계층입니다.
- **D.** An Xform hierarchy / Xform 계층 ✅
  - [정답] 예: 어셈블리 → Xform 계층, 파트 → Mesh, 조인트 → UsdPhysics 조인트 프림입니다.

<details><summary>종합 해설</summary>

정답: D. 어셈블리 → Xform 계층입니다.  
  
왜 그런가요?  
개념 데이터 매핑(Conceptual Data Mapping)은 원본 툴의 개념을 USD 개념에 대응시키는 작업입니다. 예: 어셈블리 → Xform 계층, 파트 → Mesh, 조인트 → UsdPhysics 조인트 프림.  
  
기억 팁: 묶음 = Xform.  
  
다시 볼 곳: 레슨 「상호운용성과 데이터 교환」 2단계 '개념 데이터 매핑'

</details>

### Q-D4-156 · 4.5 · Beginner · 기억 · doc-verified

A converter team is writing the first-step script that pulls data out of CAD. What should that step prioritize?

> 변환팀이 CAD에서 데이터를 꺼내는 첫 단계 스크립트를 작성합니다. 이 단계는 무엇을 우선해야 합니까?

- **A.** Source fidelity, units recorded / 원본 충실, 단위 기록 ✅
  - [정답] 1단계(추출)는 원본 데이터를 최대한 충실하게 USD로 옮기고, 원본 단위·구조를 유지하며 metersPerUnit, upAxis를 정확히 기록합니다.
- **B.** Simplify meshes for each consumer / 소비자별 메시 단순화
  - [오답 · 함정: 변환 단계] 그것은 2단계 변환입니다. 정답의 근거: 추출 = 원본 충실 + 단위 기록입니다.
- **C.** Rename everything to house style / 모든 이름을 사내 스타일로
  - [오답 · 함정: 변환 단계] 이름 정리는 2단계입니다. 정답의 근거: 추출 = 원본 충실 + 단위 기록입니다.
- **D.** Drop data nobody needs today / 오늘 필요 없는 데이터 삭제
  - [오답 · 함정: 변환 단계] 불필요 데이터 제거는 2단계입니다. 정답의 근거: 추출 = 원본 충실 + 단위 기록입니다.

<details><summary>종합 해설</summary>

정답: A. 추출 = 원본 충실 + 단위 기록입니다.  
  
왜 그런가요?  
1단계 추출은 원본에 충실하게(단위 기록 포함), 2단계 변환은 소비자에 맞게 합니다. 1단계(추출)는 원본 데이터를 최대한 충실하게 USD로 옮깁니다. 원본 단위·구조를 유지하고 metersPerUnit, upAxis를 정확히 기록합니다.  
  
기억 팁: 먼저 받아 적기.  
  
다시 볼 곳: 레슨 「상호운용성과 데이터 교환」 3단계 '2단계 교환 패턴', 핵심 먼저: 3줄 요약

</details>

### Q-D4-157 · 4.5 · Beginner · 기억 · doc-verified

Which tasks belong to phase 2 (transform)?

> 2단계(변환)에 속하는 작업은 무엇입니까?

- **A.** Unit fixes, decimation, renaming / 단위 변환·단순화·이름 정리 ✅
  - [정답] 2단계(변환)는 소비자별 요구에 맞게 단위/축 변환, 폴리곤 단순화, 이름 정리, 불필요 데이터 제거 등을 합니다.
- **B.** Recording the source units only / 원본 단위만 기록
  - [오답 · 함정: 추출 단계] 단위 기록은 1단계입니다. 정답의 근거: 변환 = 소비자 맞춤 작업입니다.
- **C.** Keeping the source structure as is / 원본 구조를 그대로 유지
  - [오답 · 함정: 추출 단계] 원본 유지는 1단계입니다. 정답의 근거: 변환 = 소비자 맞춤 작업입니다.
- **D.** Copying CAD data with full fidelity / CAD 데이터를 충실히 복사
  - [오답 · 함정: 추출 단계] 충실한 복사는 1단계입니다. 정답의 근거: 변환 = 소비자 맞춤 작업입니다.

<details><summary>종합 해설</summary>

정답: A. 변환 = 소비자 맞춤 작업입니다.  
  
왜 그런가요?  
2단계(변환)는 소비자별 요구에 맞게 단위/축 변환, 폴리곤 단순화, 이름 정리, 불필요 데이터 제거 등을 합니다.  
  
기억 팁: 듣는 사람에 맞게 다듬기.  
  
다시 볼 곳: 레슨 「상호운용성과 데이터 교환」 3단계 '2단계 교환 패턴'

</details>

### Q-D4-158 · 4.5 · Beginner · 이해 · doc-verified

In the interpreter analogy, why does keeping a written record of the original speech help?

> 통역사 비유에서 원문 기록을 남기면 왜 도움이 됩니까?

- **A.** You can re-interpret for others / 다시 통역할 수 있다 ✅
  - [정답] 원문 기록이 있으니 다른 사람에게도 다시 통역할 수 있습니다. 원본 충실 데이터가 있으면 다른 소비자용 변환을 다시 만들 수 있습니다.
- **B.** It makes the speech shorter / 연설이 짧아진다
  - [오답 · 함정: 분량] 비유의 요점이 아닙니다. 정답의 근거: 원본 기록 = 재변환 가능성입니다.
- **C.** It replaces the interpreter / 통역사가 필요 없어진다
  - [오답 · 함정: 대체] 통역(변환)은 여전히 필요합니다. 정답의 근거: 원본 기록 = 재변환 가능성입니다.
- **D.** It guarantees every pun survives / 모든 말장난이 살아남는다
  - [오답 · 함정: 완벽 왕복] 완벽히 옮기지 못해도 됩니다. 정답의 근거: 원본 기록 = 재변환 가능성입니다.

<details><summary>종합 해설</summary>

정답: A. 원본 기록 = 재변환 가능성입니다.  
  
왜 그런가요?  
먼저 원문을 정확히 받아 적고(추출), 듣는 사람에 맞게 다듬어(변환) 전달합니다. 원문 기록이 있으니 다른 사람에게도 다시 통역할 수 있습니다. 원본 충실 데이터가 남아 있어 다른 소비자용 변환을 다시 만들 수 있습니다.  
  
기억 팁: 받아 적은 원문은 재활용된다.  
  
다시 볼 곳: 레슨 「상호운용성과 데이터 교환」 3단계 '2단계 교환 패턴', 쉬운 비유: 통역사

</details>

### Q-D4-159 · 4.5 · Beginner · 기억 · doc-verified

Which implementation lets another format be read as if it were USD?

> 다른 포맷을 USD처럼 읽게 해 주는 구현 방식은 무엇입니까?

- **A.** A session layer / 세션 레이어 하나
  - [오답 · 함정: 레이어] 임시 편집 레이어입니다. 정답의 근거: 다른 포맷을 USD처럼 = 파일 포맷 플러그인입니다.
- **B.** A Hydra render delegate / Hydra 렌더 델리게이트
  - [오답 · 함정: 렌더] 렌더러 연결부입니다. 정답의 근거: 다른 포맷을 USD처럼 = 파일 포맷 플러그인입니다.
- **C.** A population mask / population mask 설정
  - [오답 · 함정: 로딩] 불러올 경로 제한 기능입니다. 정답의 근거: 다른 포맷을 USD처럼 = 파일 포맷 플러그인입니다.
- **D.** An Sdf file format plugin / Sdf 파일 포맷 플러그인 ✅
  - [정답] 구현 방식에는 내보내기/가져오기 플러그인, 독립 변환기, 다른 포맷을 USD처럼 읽게 해 주는 파일 포맷 플러그인(Sdf file format plugin)이 있습니다.

<details><summary>종합 해설</summary>

정답: D. 다른 포맷을 USD처럼 = 파일 포맷 플러그인입니다.  
  
왜 그런가요?  
구현 방식은 내보내기/가져오기 플러그인, 독립 변환기, 또는 다른 포맷을 USD처럼 읽게 해주는 파일 포맷 플러그인(Sdf file format plugin) 등이 있습니다.  
  
기억 팁: 포맷 번역기.  
  
다시 볼 곳: 레슨 「상호운용성과 데이터 교환」 6단계 '구현 방식'

</details>

### Q-D4-160 · 4.5 · Beginner · 기억 · doc-verified

What does 'conceptual data mapping' refer to?

> 'conceptual data mapping'은 무엇을 가리킵니까?

- **A.** Drawing a map of the factory / 공장 지도를 그리는 것
  - [오답 · 함정: 직역] 지도를 그리는 것이 아닙니다. 정답의 근거: 개념 매핑 = 원본 개념 → USD 개념입니다.
- **B.** Pairing source and USD ideas / 원본·USD 개념 대응 ✅
  - [정답] conceptual data mapping은 원본 개념을 USD 개념에 대응시키는 것입니다.
- **C.** Mapping textures onto meshes / 텍스처를 메시에 입히기
  - [오답 · 함정: UV 혼동] 텍스처 매핑이 아닙니다. 정답의 근거: 개념 매핑 = 원본 개념 → USD 개념입니다.
- **D.** Planning a network diagram / 네트워크 구성도 계획
  - [오답 · 함정: 무관] 네트워크와 관계없습니다. 정답의 근거: 개념 매핑 = 원본 개념 → USD 개념입니다.

<details><summary>종합 해설</summary>

정답: B. 개념 매핑 = 원본 개념 → USD 개념입니다.  
  
왜 그런가요?  
conceptual data mapping은 원본 개념을 USD 개념에 대응시키기입니다. 개념 데이터 매핑으로 원본 툴의 개념(파트, 어셈블리, 조인트)을 USD 개념에 대응시킵니다.  
  
기억 팁: 단어장 만들기.  
  
다시 볼 곳: 레슨 「상호운용성과 데이터 교환」 시험 영어, 핵심 먼저: 3줄 요약

</details>

### Q-D4-161 · 4.5 · Beginner · 이해 · doc-verified

Is the two-phase exchange pattern a mandatory rule for every tool?

> 2단계 교환 패턴은 모든 툴에 필수인 규칙입니까?

- **A.** Only for renderers / 렌더러에만 해당
  - [오답 · 함정: 범위 오해] 렌더러 전용 개념이 아닙니다. 정답의 근거: 패턴이지 규칙이 아닙니다.
- **B.** Yes; USD enforces it / 그렇다, USD가 강제
  - [오답 · 함정: 강제 오해] USD가 강제하지 않습니다. 정답의 근거: 패턴이지 규칙이 아닙니다.
- **C.** Yes, for CAD only / CAD에서만 필수
  - [오답 · 함정: 범위 오해] 필수 규칙이 아닙니다. 정답의 근거: 패턴이지 규칙이 아닙니다.
- **D.** No; a useful pattern / 아니다, 유용한 패턴 ✅
  - [정답] 2단계 패턴은 유용한 패턴이지 모든 툴에 필수인 규칙은 아닙니다. 패턴이지 규칙이 아닙니다.

<details><summary>종합 해설</summary>

정답: D. 패턴이지 규칙이 아닙니다.  
  
왜 그런가요?  
2단계 패턴은 유용한 '패턴'이지 모든 툴에 필수인 '규칙'은 아닙니다. 또한 소비자마다 수용 기준이 다릅니다.  
  
기억 팁: 권장 레시피, 법은 아님.  
  
다시 볼 곳: 레슨 「상호운용성과 데이터 교환」 4단계 '패턴이지 규칙은 아니다, 소비자마다 기준이 다르다'

</details>

### Q-D4-162 · 4.5 · Intermediate · 분석 · doc-verified

A millimeter CAD robot (reach 500) is referenced into a meters stage without conversion. What will reviewers see?

> 밀리미터 CAD 로봇(도달 거리 500)을 변환 없이 미터 스테이지에 레퍼런스합니다. 리뷰어는 무엇을 보게 됩니까?

- **A.** A correctly sized robot / 크기가 맞는 로봇
  - [오답 · 함정: 자동 변환] 레퍼런스는 단위를 자동으로 바꾸지 않습니다. 정답의 근거: 단위를 빠뜨리면 1000배 차이가 납니다.
- **B.** A robot 1000x too large / 1000배 큰 로봇 ✅
  - [정답] 단위 변환 없이 미터 단위 스테이지에 가져오면 500을 500 m로 읽어 로봇이 1000배 크게 보입니다.
- **C.** A robot 1000x too small / 1000배 작은 로봇
  - [오답 · 함정: 방향 혼동] 500을 500 m로 읽으므로 커집니다. 정답의 근거: 단위를 빠뜨리면 1000배 차이가 납니다.
- **D.** No robot; the load fails / 로드 실패로 로봇 없음
  - [오답 · 함정: 실패 착각] 로드는 되고 크기만 틀립니다. 정답의 근거: 단위를 빠뜨리면 1000배 차이가 납니다.

<details><summary>종합 해설</summary>

정답: B. 단위를 빠뜨리면 1000배 차이가 납니다.  
  
왜 그런가요?  
밀리미터로 만든 CAD 모델은 500(= 0.5 m)처럼 숫자가 큽니다. 이것을 단위 변환 없이 미터 단위 스테이지에 가져오면 500을 500 m로 읽어 로봇이 1000배 크게 보입니다.  
  
기억 팁: mm를 m로 읽으면 거인.  
  
다시 볼 곳: 레슨 「상호운용성과 데이터 교환」 5단계 '단위를 빠뜨리면 생기는 일'

</details>

### Q-D4-163 · 4.5 · Intermediate · 적용 · doc-verified

A customer only needs a visual design review of a robot cell. Which acceptance criterion fits that consumer?

> 고객이 로봇 셀의 시각 디자인 리뷰만 필요로 합니다. 이 소비자에게 맞는 수용 기준은 무엇입니까?

- **A.** Joints, mass, and colliders / 조인트·질량·충돌체
  - [오답 · 함정: 시뮬레이션용] 그것은 시뮬레이션 소비자의 기준입니다. 정답의 근거: 소비자마다 기준이 다릅니다.
- **B.** Right geometry, materials / 형상과 재질 정확성 ✅
  - [정답] 고객 시각화 리뷰용이라면 편집 가능한 왕복이 필요 없고 형상·재질만 맞으면 될 수 있습니다.
- **C.** Full editable round trip / 편집 가능한 완전 왕복
  - [오답 · 함정: 과잉] 시각 리뷰에는 필요 없습니다. 정답의 근거: 소비자마다 기준이 다릅니다.
- **D.** Original CAD history tree / 원본 CAD 이력 트리
  - [오답 · 함정: 과잉] 리뷰에 필요한 데이터가 아닙니다. 정답의 근거: 소비자마다 기준이 다릅니다.

<details><summary>종합 해설</summary>

정답: B. 소비자마다 기준이 다릅니다.  
  
왜 그런가요?  
소비자마다 수용 기준이 다릅니다. 고객 시각화 리뷰용이라면 편집 가능한 왕복이 필요 없고 형상·재질만 맞으면 될 수 있습니다. 시뮬레이션용이라면 조인트·질량·충돌체가 필수입니다.  
  
기억 팁: 보는 사람 = 겉모습.  
  
다시 볼 곳: 레슨 「상호운용성과 데이터 교환」 4단계 '패턴이지 규칙은 아니다, 소비자마다 기준이 다르다'

</details>

### Q-D4-164 · 4.5 · Intermediate · 적용 · doc-verified

A simulation team receives a converted robot. Which data must survive for them?

> 시뮬레이션팀이 변환된 로봇을 받습니다. 이 팀에게 반드시 살아남아야 할 데이터는 무엇입니까?

- **A.** Joints, mass, colliders / 조인트·질량·충돌체 ✅
  - [정답] 시뮬레이션용이라면 조인트·질량·충돌체가 필수입니다. 시뮬레이션 = 조인트·질량·충돌체입니다.
- **B.** Only shading networks / 셰이딩 네트워크만
  - [오답 · 함정: 시각용] 시각 리뷰 쪽 관심사입니다. 정답의 근거: 시뮬레이션 = 조인트·질량·충돌체입니다.
- **C.** Only preview images / 미리보기 이미지만
  - [오답 · 함정: 시각용] 시뮬레이션에 쓸 수 없습니다. 정답의 근거: 시뮬레이션 = 조인트·질량·충돌체입니다.
- **D.** Only the CAD file name / CAD 파일 이름만
  - [오답 · 함정: 메타] 물리 데이터가 필요합니다. 정답의 근거: 시뮬레이션 = 조인트·질량·충돌체입니다.

<details><summary>종합 해설</summary>

정답: A. 시뮬레이션 = 조인트·질량·충돌체입니다.  
  
왜 그런가요?  
고객 시각화 리뷰용이라면 형상·재질만 맞으면 될 수 있습니다. 시뮬레이션용이라면 조인트·질량·충돌체가 필수입니다.  
  
기억 팁: 움직이려면 관절과 무게.  
  
다시 볼 곳: 레슨 「상호운용성과 데이터 교환」 4단계 '패턴이지 규칙은 아니다, 소비자마다 기준이 다르다'

</details>

### Q-D4-165 · 4.5 · Intermediate · 분석 · doc-verified

A converter goes straight from CAD to a decimated, meter-scaled sim asset with no faithful intermediate. A new VR consumer appears. What problem arises?

> 변환기가 충실한 중간본 없이 CAD에서 바로 단순화·미터 변환된 시뮬레이션 에셋을 만듭니다. 새 VR 소비자가 생겼습니다. 어떤 문제가 생깁니까?

- **A.** Decimation increases detail / 단순화가 디테일을 늘린다
  - [오답 · 함정: 오해] 단순화는 디테일을 줄입니다. 정답의 근거: 원본 충실 추출본이 재변환의 기반입니다.
- **B.** VR can't read any USD / VR은 USD를 못 읽는다
  - [오답 · 함정: 기술 부정] 근거 없는 주장입니다. 정답의 근거: 원본 충실 추출본이 재변환의 기반입니다.
- **C.** No faithful base to redo / 충실한 원본이 없음 ✅
  - [정답] 2단계로 나누면 원본 충실 데이터가 남아 있어 다른 소비자용 변환을 다시 만들 수 있습니다. 바로 변환하면 그 기반이 없습니다.
- **D.** Meters are illegal in VR / VR에서 미터는 금지
  - [오답 · 함정: 무관] 근거 없는 주장입니다. 정답의 근거: 원본 충실 추출본이 재변환의 기반입니다.

<details><summary>종합 해설</summary>

정답: C. 원본 충실 추출본이 재변환의 기반입니다.  
  
왜 그런가요?  
1단계 추출은 원본에 충실하게(단위 기록 포함), 2단계 변환은 소비자에 맞게 합니다. 이렇게 나누면 원본 충실 데이터가 남아 있어 다른 소비자용 변환을 다시 만들 수 있습니다.  
  
기억 팁: 원문 기록이 없으면 재통역 불가.  
  
다시 볼 곳: 레슨 「상호운용성과 데이터 교환」 3단계 '2단계 교환 패턴', 핵심 먼저: 3줄 요약

</details>

### Q-D4-166 · 4.5 · Intermediate · 적용 · doc-verified

A CAD robot has parts, an assembly tree, and revolute joints. Which mapping matches the lesson's example?

> CAD 로봇에 파트, 어셈블리 트리, 회전 조인트가 있습니다. 레슨 예시와 맞는 매핑은 무엇입니까?

- **A.** Mesh, Mesh tree, attributes / Mesh·Mesh 계층·어트리뷰트
  - [오답 · 함정: 조인트 누락] 조인트는 조인트 프림에 대응합니다. 정답의 근거: 파트=Mesh, 어셈블리=Xform, 조인트=조인트 프림입니다.
- **B.** Xform, Mesh tree, joint prims / Xform·Mesh 계층·조인트 프림
  - [오답 · 함정: 뒤바뀜] 파트와 어셈블리 대응이 뒤바뀌었습니다. 정답의 근거: 파트=Mesh, 어셈블리=Xform, 조인트=조인트 프림입니다.
- **C.** Mesh, Xform tree, joint prims / Mesh·Xform 계층·조인트 프림 ✅
  - [정답] 어셈블리 → Xform 계층, 파트 → Mesh, 조인트 → UsdPhysics 조인트 프림입니다.
- **D.** Texture, Xform, materials / 텍스처·Xform·재질
  - [오답 · 함정: 엉뚱함] 파트와 조인트 대응이 틀렸습니다. 정답의 근거: 파트=Mesh, 어셈블리=Xform, 조인트=조인트 프림입니다.

<details><summary>종합 해설</summary>

정답: C. 파트=Mesh, 어셈블리=Xform, 조인트=조인트 프림입니다.  
  
왜 그런가요?  
개념 데이터 매핑(Conceptual Data Mapping)은 원본 툴의 개념(CAD의 파트·어셈블리·조인트·재질)을 USD 개념(프림 계층, 스키마, 프로퍼티)에 대응시키는 작업입니다. 예: 어셈블리 → Xform 계층, 파트 → Mesh, 조인트 → UsdPhysics 조인트 프림.  
  
기억 팁: 부품·묶음·관절.  
  
다시 볼 곳: 레슨 「상호운용성과 데이터 교환」 2단계 '개념 데이터 매핑'

</details>

### Q-D4-167 · 4.5 · Intermediate · 분석 · doc-verified

A TD expects that referencing a millimeter asset into a meter stage will rescale it automatically. What does the lesson say?

> TD가 밀리미터 에셋을 미터 스테이지에 레퍼런스하면 자동으로 스케일이 맞춰질 거라 기대합니다. 레슨은 무엇이라고 합니까?

- **A.** Only payloads convert units / 페이로드만 단위를 변환
  - [오답 · 함정: 아크 혼동] 어떤 아크도 단위를 바꾸지 않습니다. 정답의 근거: 단위는 직접 기록하고 맞춥니다.
- **B.** References always convert units / 레퍼런스는 항상 단위를 변환
  - [오답 · 함정: 자동 변환] 자동 변환은 없습니다. 정답의 근거: 단위는 직접 기록하고 맞춥니다.
- **C.** References don't convert units / 레퍼런스는 단위 불변 ✅
  - [정답] 레퍼런스를 통해 가져와도 단위는 자동으로 바뀌지 않습니다. 1단계에서 원본 단위를 기록하고 2단계에서 맞춥니다.
- **D.** Units don't matter in USD / USD에서 단위는 무의미
  - [오답 · 함정: 무시] 단위가 틀리면 크기가 1000배 달라집니다. 정답의 근거: 단위는 직접 기록하고 맞춥니다.

<details><summary>종합 해설</summary>

정답: C. 단위는 직접 기록하고 맞춥니다.  
  
왜 그런가요?  
그래서 1단계 추출에서 원본 단위(metersPerUnit = 0.001)를 정확히 기록하고, 2단계에서 맞춥니다. 레퍼런스를 통해 가져와도 단위는 자동으로 바뀌지 않습니다.  
  
기억 팁: 레퍼런스는 자를 바꾸지 않는다.  
  
다시 볼 곳: 레슨 「상호운용성과 데이터 교환」 5단계 '단위를 빠뜨리면 생기는 일'

</details>

### Q-D4-168 · 4.5 · Intermediate · 적용 · doc-verified

Before building a CAD-to-USD converter, which question should the team answer first?

> CAD→USD 변환기를 만들기 전에 팀이 먼저 답해야 할 질문은 무엇입니까?

- **A.** What must survive at each boundary? / 경계별로 남길 것은? ✅
  - [정답] 상호운용성은 각 경계에서 '무엇이 반드시 살아남아야 하는가'를 정하는 것에서 시작합니다.
- **B.** Which logo goes on the converter? / 변환기에 어떤 로고를 넣나?
  - [오답 · 함정: 무관] 데이터 요구와 관계없습니다. 정답의 근거: 경계별 생존 데이터부터 정합니다.
- **C.** Can every byte round-trip? / 모든 바이트가 왕복되나?
  - [오답 · 함정: 완벽 왕복] 완벽한 왕복이 목표가 아닙니다. 정답의 근거: 경계별 생존 데이터부터 정합니다.
- **D.** Which renderer is the fastest? / 어떤 렌더러가 가장 빠른가?
  - [오답 · 함정: 렌더] 변환 설계의 첫 질문이 아닙니다. 정답의 근거: 경계별 생존 데이터부터 정합니다.

<details><summary>종합 해설</summary>

정답: A. 경계별 생존 데이터부터 정합니다.  
  
왜 그런가요?  
상호운용성은 '다른 툴 사이에서 필요한 데이터가 살아남는 것'입니다. 모든 데이터를 완벽히 왕복시키는 것이 아니라, 각 경계에서 '무엇이 반드시 살아남아야 하는가'를 정하는 것에서 시작합니다.  
  
기억 팁: 꼭 전할 말부터.  
  
다시 볼 곳: 레슨 「상호운용성과 데이터 교환」 1단계 '상호운용성이란'

</details>

### Q-D4-169 · 4.5 · Intermediate · 분석 · doc-verified

A simple viewer only needs to read one proprietary scan format as USD, with no export. Must the team build a full two-phase pipeline?

> 단순 뷰어가 독자 스캔 포맷 하나를 USD처럼 읽기만 하면 되고 내보내기는 없습니다. 팀이 완전한 2단계 파이프라인을 꼭 만들어야 합니까?

- **A.** Yes; USD requires two phases / 그렇다, USD가 2단계를 요구
  - [오답 · 함정: 강제 오해] USD가 요구하지 않습니다. 정답의 근거: 상황에 맞게 패턴을 적용합니다.
- **B.** No; a pattern, not a rule / 아니다, 패턴일 뿐 ✅
  - [정답] 2단계 패턴은 유용한 패턴이지 모든 툴에 필수인 규칙은 아닙니다. 파일 포맷 플러그인으로 읽기만 해도 될 수 있습니다.
- **C.** Yes; viewers need round trips / 그렇다, 뷰어는 왕복이 필요
  - [오답 · 함정: 과잉] 읽기 전용 뷰어에 왕복은 필요 없습니다. 정답의 근거: 상황에 맞게 패턴을 적용합니다.
- **D.** No; scans can't become USD / 아니다, 스캔은 USD가 될 수 없다
  - [오답 · 함정: 부정] 파일 포맷 플러그인 등으로 가능합니다. 정답의 근거: 상황에 맞게 패턴을 적용합니다.

<details><summary>종합 해설</summary>

정답: B. 상황에 맞게 패턴을 적용합니다.  
  
왜 그런가요?  
2단계 패턴은 유용한 '패턴'이지 모든 툴에 필수인 '규칙'은 아닙니다. 구현 방식은 다른 포맷을 USD처럼 읽게 해주는 파일 포맷 플러그인(Sdf file format plugin) 등이 있습니다.  
  
기억 팁: 필요한 만큼만.  
  
다시 볼 곳: 레슨 「상호운용성과 데이터 교환」 4단계 '패턴이지 규칙은 아니다, 소비자마다 기준이 다르다', 6단계 '구현 방식'

</details>

### Q-D4-170 · 4.5 · Beginner · 이해 · doc-verified

Which pair correctly describes 'extract' vs 'transform'?

> 'extract'와 'transform'을 바르게 설명한 쌍은 무엇입니까?

- **A.** Compress vs decompress / 압축 vs 압축 해제
  - [오답 · 함정: 직역] 압축과 관계없습니다. 정답의 근거: 추출 = 충실, 변환 = 맞춤입니다.
- **B.** Faithful vs consumer-fit / 충실 vs 맞춤 ✅
  - [정답] extract / transform은 추출(원본 충실) / 변환(소비자 맞춤)입니다.
- **C.** Render vs composite / 렌더 vs 합성
  - [오답 · 함정: 무관] 렌더링 용어가 아닙니다. 정답의 근거: 추출 = 충실, 변환 = 맞춤입니다.
- **D.** Upload vs download / 업로드 vs 다운로드
  - [오답 · 함정: 무관] 전송 방향이 아닙니다. 정답의 근거: 추출 = 충실, 변환 = 맞춤입니다.

<details><summary>종합 해설</summary>

정답: B. 추출 = 충실, 변환 = 맞춤입니다.  
  
왜 그런가요?  
extract / transform은 추출(원본 충실) / 변환(소비자 맞춤)입니다. 1단계 추출은 원본에 충실하게(단위 기록 포함), 2단계 변환은 소비자에 맞게 합니다.  
  
기억 팁: 받아 적기 vs 다듬기.  
  
다시 볼 곳: 레슨 「상호운용성과 데이터 교환」 시험 영어, 핵심 먼저: 3줄 요약

</details>

### Q-D4-171 · 4.5 · Advanced · 분석 · 심화 · code-verified

A millimeter extract is referenced into a meters sim stage, then a script converts the reach for the sim team. What does this code print?

> 밀리미터 추출본을 미터 시뮬레이션 스테이지에 레퍼런스한 뒤 스크립트가 시뮬레이션팀용으로 도달 거리를 변환합니다. 다음 코드는 무엇을 출력합니까?

```python
import tempfile, os
from pxr import Usd, UsdGeom, Sdf
d = tempfile.mkdtemp()
cad = Usd.Stage.CreateNew(os.path.join(d, "robot_extract.usda"))
UsdGeom.SetStageMetersPerUnit(cad, UsdGeom.LinearUnits.millimeters)
root = UsdGeom.Xform.Define(cad, "/Robot"); cad.SetDefaultPrim(root.GetPrim())
root.GetPrim().CreateAttribute("reach", Sdf.ValueTypeNames.Double).Set(500.0); cad.Save()
sim = Usd.Stage.CreateInMemory(); UsdGeom.SetStageMetersPerUnit(sim, UsdGeom.LinearUnits.meters)
sim.DefinePrim("/Cell/Robot").GetReferences().AddReference(os.path.join(d, "robot_extract.usda"))
reach = sim.GetAttributeAtPath("/Cell/Robot.reach").Get()
src = UsdGeom.GetStageMetersPerUnit(Usd.Stage.Open(os.path.join(d, "robot_extract.usda")))
dst = UsdGeom.GetStageMetersPerUnit(sim)
print(reach, src, dst, reach * src / dst)
```

- **A.** 500.0 0.001 1.0 500000.0
  - [오답 · 함정: 방향 혼동] mm → m는 곱하기 0.001입니다. 정답의 근거: 기록된 원본 단위로 2단계에서 맞춥니다.
- **B.** 0.5 0.001 1.0 0.5
  - [오답 · 함정: 자동 변환] 레퍼런스는 단위를 자동으로 바꾸지 않아 값은 500입니다.
- **C.** 500.0 1.0 1.0 500.0
  - [오답 · 함정: 단위 무시] 추출 단계에서 0.001을 기록했습니다. 정답의 근거: 기록된 원본 단위로 2단계에서 맞춥니다.
- **D.** 500.0 0.001 1.0 0.5 ✅
  - [정답] 레퍼런스로 가져와도 값은 500 그대로이고, 원본 단위 0.001을 기록해 두었기 때문에 2단계에서 0.5 m로 맞출 수 있습니다.

<details><summary>종합 해설</summary>

정답: D. 기록된 원본 단위로 2단계에서 맞춥니다.  
  
왜 그런가요?  
1단계 추출에서 원본 단위(metersPerUnit = 0.001)를 정확히 기록하고, 2단계에서 맞춥니다. 레퍼런스를 통해 가져와도 단위는 자동으로 바뀌지 않습니다.  
  
기억 팁: 기록이 있어야 맞출 수 있다.  
  
다시 볼 곳: 레슨 「상호운용성과 데이터 교환」 3단계 '2단계 교환 패턴', 5단계 '단위를 빠뜨리면 생기는 일'

</details>

### Q-D4-172 · 4.5 · Advanced · 분석 · doc-verified

Design an exchange for one CAD source feeding both a client visual review and a physics simulator. Which design follows the lesson?

> 하나의 CAD 원본이 고객 시각 리뷰와 물리 시뮬레이터 둘 다에 공급되는 교환을 설계합니다. 레슨을 따르는 설계는 무엇입니까?

- **A.** One sim asset reused for review / 시뮬레이션 에셋 하나를 리뷰에도 재사용
  - [오답 · 함정: 단일 변환] 소비자마다 기준이 달라 하나로 맞추기 어렵습니다. 정답의 근거: 추출은 하나, 변환은 소비자별입니다.
- **B.** One faithful extract, two transforms / 추출 하나, 변환 둘 ✅
  - [정답] 원본 충실 추출본 하나를 남기고, 시각 리뷰용(형상·재질, 단순화)과 시뮬레이션용(조인트·질량·충돌체, 미터)으로 각각 변환합니다.
- **C.** Two separate CAD exports by hand / 손으로 CAD를 두 번 따로 내보내기
  - [오답 · 함정: 중복] 충실한 공통 원본이 없어 일관성이 깨집니다. 정답의 근거: 추출은 하나, 변환은 소비자별입니다.
- **D.** Full round trip for both consumers / 두 소비자 모두 완전 왕복
  - [오답 · 함정: 과잉] 완벽한 왕복은 필요하지 않습니다. 정답의 근거: 추출은 하나, 변환은 소비자별입니다.

<details><summary>종합 해설</summary>

정답: B. 추출은 하나, 변환은 소비자별입니다.  
  
왜 그런가요?  
1단계 추출은 원본에 충실하게(단위 기록 포함), 2단계 변환은 소비자에 맞게 합니다. 고객 시각화 리뷰용이라면 형상·재질만 맞으면 될 수 있습니다. 시뮬레이션용이라면 조인트·질량·충돌체가 필수입니다.  
  
기억 팁: 원문 하나, 통역 둘.  
  
다시 볼 곳: 레슨 「상호운용성과 데이터 교환」 4단계 '패턴이지 규칙은 아니다, 소비자마다 기준이 다르다', 핵심 먼저: 3줄 요약

</details>

### Q-D4-173 · 4.5 · Advanced · 분석 · doc-verified

An extract records metersPerUnit = 0.001 and upAxis = Z, keeps CAD names, and maps joints to joint prims. A reviewer says it 'isn't consumer-ready'. Is that a flaw?

> 추출본이 metersPerUnit = 0.001, upAxis = Z를 기록하고 CAD 이름을 유지하며 조인트를 조인트 프림으로 매핑했습니다. 리뷰어가 '소비자용으로 준비되지 않았다'고 합니다. 결함입니까?

- **A.** Yes; joints should be dropped / 그렇다, 조인트는 버려야
  - [오답 · 함정: 데이터 손실] 조인트는 시뮬레이션에 필수일 수 있습니다. 정답의 근거: 추출은 충실, 맞춤은 변환 단계입니다.
- **B.** Yes; extracts must be in meters / 그렇다, 추출본은 미터여야
  - [오답 · 함정: 단계 혼동] 추출본은 원본 단위를 유지합니다. 정답의 근거: 추출은 충실, 맞춤은 변환 단계입니다.
- **C.** Yes; CAD names must be removed / 그렇다, CAD 이름은 지워야
  - [오답 · 함정: 단계 혼동] 이름 정리는 2단계 작업입니다. 정답의 근거: 추출은 충실, 맞춤은 변환 단계입니다.
- **D.** No; consumer fit is phase 2 / 아니다, 소비자 맞춤은 2단계 ✅
  - [정답] 1단계 추출은 원본 단위·구조를 유지하고 단위를 기록하는 것이 목표입니다. 이름 정리·단위 변환 같은 소비자 맞춤은 2단계에서 합니다.

<details><summary>종합 해설</summary>

정답: D. 추출은 충실, 맞춤은 변환 단계입니다.  
  
왜 그런가요?  
1단계(추출)는 원본 데이터를 최대한 충실하게 USD로 옮깁니다. 원본 단위·구조를 유지하고 metersPerUnit, upAxis를 정확히 기록합니다. 2단계(변환)는 소비자별 요구에 맞게 단위/축 변환, 폴리곤 단순화, 이름 정리 등을 합니다.  
  
기억 팁: 받아 적은 원문은 원문 그대로.  
  
다시 볼 곳: 레슨 「상호운용성과 데이터 교환」 3단계 '2단계 교환 패턴'

</details>

### Q-D4-174 · 4.5 · Advanced · 분석 · doc-verified

Three teams propose integrations: (1) an exporter plugin in their DCC, (2) a standalone converter, (3) a plugin that lets USD read their format directly. Which statement is right?

> 세 팀이 통합 방식을 제안합니다: (1) DCC 내 내보내기 플러그인, (2) 독립 변환기, (3) USD가 자기 포맷을 직접 읽게 하는 플러그인. 맞는 진술은 무엇입니까?

- **A.** Only (1); USD can't read others / (1)만 맞다, USD는 남의 포맷 불가
  - [오답 · 함정: 부정] 파일 포맷 플러그인으로 읽을 수 있습니다. 정답의 근거: 세 가지 구현 방식이 모두 가능합니다.
- **B.** Only (2); plugins are banned / (2)만 맞다, 플러그인 금지
  - [오답 · 함정: 금지 오해] 플러그인도 유효한 방식입니다. 정답의 근거: 세 가지 구현 방식이 모두 가능합니다.
- **C.** Only (3); converters lose data / (3)만 맞다, 변환기는 손실
  - [오답 · 함정: 단정] 변환기도 유효합니다. 정답의 근거: 세 가지 구현 방식이 모두 가능합니다.
- **D.** All three are valid options / 셋 다 유효한 방식 ✅
  - [정답] 구현 방식은 내보내기/가져오기 플러그인, 독립 변환기, 또는 다른 포맷을 USD처럼 읽게 해주는 파일 포맷 플러그인 등이 있습니다.

<details><summary>종합 해설</summary>

정답: D. 세 가지 구현 방식이 모두 가능합니다.  
  
왜 그런가요?  
구현 방식은 내보내기/가져오기 플러그인, 독립 변환기, 또는 다른 포맷을 USD처럼 읽게 해주는 파일 포맷 플러그인(Sdf file format plugin) 등이 있습니다.  
  
기억 팁: 길은 여러 개.  
  
다시 볼 곳: 레슨 「상호운용성과 데이터 교환」 6단계 '구현 방식'

</details>

### Q-D4-175 · 4.6 · Beginner · 이해 · doc-verified

In one sentence, how do payloads and instancing differ?

> 페이로드와 인스턴싱의 차이를 한 문장으로 하면 무엇입니까?

- **A.** Payloads share, instancing loads / 페이로드는 공유, 인스턴싱은 로드
  - [오답 · 함정: 뒤바뀜] 역할이 뒤바뀌었습니다. 정답의 근거: 로드 제어 vs 공유입니다.
- **B.** Both only reduce file size / 둘 다 파일 크기만 줄임
  - [오답 · 함정: 동일시] 두 기능은 다른 문제를 풉니다. 정답의 근거: 로드 제어 vs 공유입니다.
- **C.** What to load vs sharing loaded / 로드 결정 vs 공유 ✅
  - [정답] 페이로드는 '무엇을 로드할지' 제어하고, 인스턴싱은 '로드된 것을 공유'합니다.
- **D.** Both are rendering settings / 둘 다 렌더링 설정
  - [오답 · 함정: 렌더] 둘 다 씬 구성 기능입니다. 정답의 근거: 로드 제어 vs 공유입니다.

<details><summary>종합 해설</summary>

정답: C. 로드 제어 vs 공유입니다.  
  
왜 그런가요?  
페이로드는 '무엇을 로드할지' 제어하고, 인스턴싱은 '로드된 것을 공유'합니다. 페이로드와 인스턴싱이 같은 문제를 푼다고 생각하는 것은 흔한 실수입니다.  
  
기억 팁: 서고 vs 돌려 보기.  
  
다시 볼 곳: 레슨 「대규모 씬 확장성: 페이로드와 인스턴싱」 핵심 먼저: 3줄 요약

</details>

### Q-D4-176 · 4.6 · Beginner · 기억 · doc-verified

What must be set on prims referencing the same asset so they share a prototype?

> 같은 에셋을 레퍼런스하는 프림들이 프로토타입을 공유하려면 무엇을 지정해야 합니까?

- **A.** kind = assembly set / kind = assembly 지정
  - [오답 · 함정: kind] 모델 계층 분류일 뿐입니다. 정답의 근거: 공유하려면 instanceable = true입니다.
- **B.** active = false on it / active = false 지정
  - [오답 · 함정: 비활성] 프림을 비활성화할 뿐입니다. 정답의 근거: 공유하려면 instanceable = true입니다.
- **C.** instanceable = true ✅
  - [정답] 같은 에셋을 레퍼런스하는 프림에 instanceable = true를 지정해야 프로토타입을 공유합니다.
- **D.** hidden = true on it / hidden = true 지정
  - [오답 · 함정: 숨김] 표시 힌트일 뿐입니다. 정답의 근거: 공유하려면 instanceable = true입니다.

<details><summary>종합 해설</summary>

정답: C. 공유하려면 instanceable = true입니다.  
  
왜 그런가요?  
같은 에셋을 레퍼런스하는 프림에 instanceable = true를 지정해야 프로토타입을 공유합니다. instanceable은 인스턴싱을 켜는 프림 메타데이터입니다.  
  
기억 팁: 공유 스위치.  
  
다시 볼 곳: 레슨 「대규모 씬 확장성: 페이로드와 인스턴싱」 핵심 먼저: 3줄 요약, 시험 영어

</details>

### Q-D4-177 · 4.6 · Beginner · 기억 · doc-verified

What is a 'prototype' in scenegraph instancing?

> 씬그래프 인스턴싱에서 'prototype'은 무엇입니까?

- **A.** One structure all share / 공유되는 하나의 구조 ✅
  - [정답] prototype은 인스턴스들이 공유하는 하나의 구조입니다. prototype = 공유되는 하나의 구조입니다.
- **B.** A draft model before approval / 승인 전 시제품 모델
  - [오답 · 함정: 일상 의미] 시제품이라는 뜻이 아닙니다. 정답의 근거: prototype = 공유되는 하나의 구조입니다.
- **C.** The first layer in a stack / 스택의 첫 레이어
  - [오답 · 함정: 레이어] 레이어가 아닙니다. 정답의 근거: prototype = 공유되는 하나의 구조입니다.
- **D.** A copy made per instance / 인스턴스마다 만든 사본
  - [오답 · 함정: 반대] 사본이 아니라 공유 구조입니다. 정답의 근거: prototype = 공유되는 하나의 구조입니다.

<details><summary>종합 해설</summary>

정답: A. prototype = 공유되는 하나의 구조입니다.  
  
왜 그런가요?  
prototype은 인스턴스들이 공유하는 하나의 구조입니다. 컴포지션이 동일한 프림들은 하나의 프로토타입(prototype)을 공유합니다.  
  
기억 팁: 원본 한 권.  
  
다시 볼 곳: 레슨 「대규모 씬 확장성: 페이로드와 인스턴싱」 2단계 '인스턴싱: 로드된 것을 공유', 시험 영어

</details>

### Q-D4-178 · 4.6 · Beginner · 기억 · doc-verified

What is an 'instance proxy'?

> 'instance proxy'는 무엇입니까?

- **A.** The editable instance root / 편집 가능한 인스턴스 루트
  - [오답 · 함정: 루트 혼동] 루트는 프록시가 아닙니다. 정답의 근거: instance proxy = 읽기 전용 자식입니다.
- **B.** A network proxy for USD files / USD 파일용 네트워크 프록시
  - [오답 · 함정: 네트워크] 네트워크 용어가 아닙니다. 정답의 근거: instance proxy = 읽기 전용 자식입니다.
- **C.** A low-res stand-in mesh / 저해상도 대체 메시
  - [오답 · 함정: 프록시 형상] 대체 형상을 뜻하지 않습니다. 정답의 근거: instance proxy = 읽기 전용 자식입니다.
- **D.** Read-only prim in instance / 인스턴스 아래 읽기 전용 프림 ✅
  - [정답] instance proxy는 인스턴스 아래의 읽기 전용 프림입니다. 개별 편집할 수 없습니다.

<details><summary>종합 해설</summary>

정답: D. instance proxy = 읽기 전용 자식입니다.  
  
왜 그런가요?  
instance proxy는 인스턴스 아래의 읽기 전용 프림입니다. 인스턴스 아래 자식은 인스턴스 프록시라서 개별 편집할 수 없고 기본 Traverse()에도 나오지 않습니다.  
  
기억 팁: 돌려 보는 책엔 메모 금지.  
  
다시 볼 곳: 레슨 「대규모 씬 확장성: 페이로드와 인스턴싱」 시험 영어, 핵심 먼저: 3줄 요약

</details>

### Q-D4-179 · 4.6 · Beginner · 이해 · doc-verified

In the library analogy, what corresponds to 5,000 students sharing one textbook's contents?

> 도서관 비유에서 학생 5,000명이 교과서 한 권의 내용을 공유하는 것은 무엇에 해당합니까?

- **A.** Payload arcs / 페이로드
  - [오답 · 함정: 서고] 서고에 두고 요청 시 꺼내는 것이 페이로드입니다. 정답의 근거: 돌려 보기 = 인스턴싱입니다.
- **B.** Instancing / 인스턴싱 ✅
  - [정답] 같은 교과서 5,000권은 한 권을 여러 사람이 돌려 보듯 내용을 공유합니다(인스턴싱).
- **C.** Sublayer stack / 서브레이어
  - [오답 · 함정: 무관] 비유에 없는 요소입니다. 정답의 근거: 돌려 보기 = 인스턴싱입니다.
- **D.** Variant sets / 배리언트
  - [오답 · 함정: 무관] 비유에 없는 요소입니다. 정답의 근거: 돌려 보기 = 인스턴싱입니다.

<details><summary>종합 해설</summary>

정답: B. 돌려 보기 = 인스턴싱입니다.  
  
왜 그런가요?  
도서관은 인기 없는 책을 서고에 두고 요청할 때만 꺼냅니다(페이로드). 같은 교과서 5,000권은 한 권을 여러 사람이 돌려 보듯 내용을 공유합니다(인스턴싱).  
  
기억 팁: 한 권을 함께 본다.  
  
다시 볼 곳: 레슨 「대규모 씬 확장성: 페이로드와 인스턴싱」 쉬운 비유: 도서관의 복사본과 대출

</details>

### Q-D4-180 · 4.6 · Beginner · 기억 · doc-verified

For a million bolts that are simple copies, which schema fits best?

> 단순 복제인 볼트 100만 개에 가장 알맞은 스키마는 무엇입니까?

- **A.** UsdGeomPointInstancer ✅
  - [정답] 수만~수백만 개의 단순 복제는 배열로 위치를 저장하는 포인트 인스턴서(UsdGeomPointInstancer)가 적합합니다.
- **B.** One payload per bolt prim / 볼트 프림마다 페이로드를 하나씩 붙임
  - [오답 · 함정: 페이로드] 개별 페이로드는 대량 복제에 무겁습니다. 정답의 근거: 대량 단순 복제 = PointInstancer입니다.
- **C.** One sublayer per bolt file / 볼트 파일마다 서브레이어를 하나씩 추가
  - [오답 · 함정: 레이어] 레이어를 늘리면 무거워집니다. 정답의 근거: 대량 단순 복제 = PointInstancer입니다.
- **D.** A variant set per bolt / 볼트마다 배리언트 세트를 하나씩 만듦
  - [오답 · 함정: 배리언트] 배리언트는 복제 수단이 아닙니다. 정답의 근거: 대량 단순 복제 = PointInstancer입니다.

<details><summary>종합 해설</summary>

정답: A. 대량 단순 복제 = PointInstancer입니다.  
  
왜 그런가요?  
수만~수백만 개의 단순 복제(나무, 볼트, 파티클)는 배열로 위치를 저장하는 포인트 인스턴서(UsdGeomPointInstancer)가 적합합니다.  
  
기억 팁: 점마다 하나씩.  
  
다시 볼 곳: 레슨 「대규모 씬 확장성: 페이로드와 인스턴싱」 6단계 '포인트 인스턴서와 조합'

</details>

### Q-D4-181 · 4.6 · Beginner · 이해 · doc-verified

Can each instanceable rack in a warehouse have its own position?

> 창고의 instanceable 선반마다 자기 위치를 가질 수 있습니까?

- **A.** Only the first rack can move / 첫 선반만 움직일 수 있음
  - [오답 · 함정: 제약 오해] 그런 제약은 없습니다. 정답의 근거: 루트는 각자 위치를 가집니다.
- **B.** No; all share one position / 아니다, 모두 한 위치를 공유
  - [오답 · 함정: 공유 과대] 공유되는 것은 내부 구조입니다. 정답의 근거: 루트는 각자 위치를 가집니다.
- **C.** Yes; each root has a transform / 그렇다, 루트마다 위치 가짐 ✅
  - [정답] 인스턴스 루트(instanceable 프림 자체)는 각자의 위치(transform)를 가지며, 배리언트 선택 같은 오피니언도 작성할 수 있습니다.
- **D.** Only if instancing is off / 인스턴싱을 끄면만 가능
  - [오답 · 함정: 제약 오해] 인스턴싱 중에도 루트는 각자 위치를 가집니다. 정답의 근거: 루트는 각자 위치를 가집니다.

<details><summary>종합 해설</summary>

정답: C. 루트는 각자 위치를 가집니다.  
  
왜 그런가요?  
인스턴스 루트(instanceable 프림 자체)는 각자의 위치(transform)를 가지며, 배리언트 선택 같은 오피니언도 작성할 수 있습니다.  
  
기억 팁: 책은 같아도 책상 위치는 각자.  
  
다시 볼 곳: 레슨 「대규모 씬 확장성: 페이로드와 인스턴싱」 3단계 '인스턴스 루트는 각자 다를 수 있다'

</details>

### Q-D4-182 · 4.6 · Beginner · 이해 · doc-verified

What problem do payloads solve in a huge scene?

> 거대한 씬에서 페이로드는 어떤 문제를 풉니까?

- **A.** Making renders look identical / 렌더를 똑같이 보이게
  - [오답 · 함정: 렌더] 시각화 조건 문제입니다. 정답의 근거: 페이로드 = 로드할 것 제어입니다.
- **B.** Sharing identical structures / 동일한 구조를 공유
  - [오답 · 함정: 인스턴싱] 공유는 인스턴싱의 역할입니다. 정답의 근거: 페이로드 = 로드할 것 제어입니다.
- **C.** Keeping unneeded parts unloaded / 불필요한 부분 안 올림 ✅
  - [정답] 페이로드는 무엇을 로드할지 제어해 필요 없는 부분을 아예 메모리에 올리지 않습니다.
- **D.** Stopping teams overwriting / 팀 간 덮어쓰기 방지
  - [오답 · 함정: 프로세스] 소유권 규칙의 영역입니다. 정답의 근거: 페이로드 = 로드할 것 제어입니다.

<details><summary>종합 해설</summary>

정답: C. 페이로드 = 로드할 것 제어입니다.  
  
왜 그런가요?  
페이로드는 '무엇을 로드할지' 제어합니다. 필요 없는 부분을 아예 메모리에 올리지 않습니다.  
  
기억 팁: 서고에 넣어 둔다.  
  
다시 볼 곳: 레슨 「대규모 씬 확장성: 페이로드와 인스턴싱」 1단계 '페이로드: 무엇을 로드할지'

</details>

### Q-D4-183 · 4.6 · Intermediate · 분석 · doc-verified

A team references the same rack asset 5,000 times but sees no memory saving. What did they likely forget?

> 팀이 같은 선반 에셋을 5,000번 레퍼런스했는데 메모리 절감이 없습니다. 무엇을 빠뜨렸을 가능성이 큽니까?

- **A.** Marking them instanceable / instanceable 지정 ✅
  - [정답] 레퍼런스만 쓰고 instanceable을 지정하지 않으면 구조가 공유되지 않습니다. '레퍼런스 = 자동 공유'가 아닙니다.
- **B.** Using many more sublayers / 서브레이어를 더 많이 쓰기
  - [오답 · 함정: 레이어] 레이어는 공유를 만들지 않습니다. 정답의 근거: 레퍼런스만으로는 공유되지 않습니다.
- **C.** Turning on a payload arc / 페이로드 아크를 켜기
  - [오답 · 함정: 페이로드] 페이로드는 로드 여부를 제어할 뿐입니다. 정답의 근거: 레퍼런스만으로는 공유되지 않습니다.
- **D.** Renaming every rack prim / 모든 선반 이름 바꾸기
  - [오답 · 함정: 이름] 이름은 공유와 관계없습니다. 정답의 근거: 레퍼런스만으로는 공유되지 않습니다.

<details><summary>종합 해설</summary>

정답: A. 레퍼런스만으로는 공유되지 않습니다.  
  
왜 그런가요?  
레퍼런스만 쓰고 instanceable을 지정하지 않으면 구조가 공유되지 않습니다. '레퍼런스 = 자동 공유'가 아닙니다.  
  
기억 팁: 같은 책도 각자 사면 공유가 아니다.  
  
다시 볼 곳: 레슨 「대규모 씬 확장성: 페이로드와 인스턴싱」 5단계 '레퍼런스 ≠ 자동 공유'

</details>

### Q-D4-184 · 4.6 · Intermediate · 적용 · doc-verified

Only Rack_0420's inner shelf must be painted red; all 5,000 racks are instanced. What should be done?

> Rack_0420의 내부 선반만 빨갛게 칠해야 하는데 선반 5,000개가 모두 인스턴스입니다. 어떻게 해야 합니까?

- **A.** De-instance it or pick a variant / 인스턴싱 해제나 다른 배리언트 ✅
  - [정답] 특정 선반 하나의 내부 부품만 바꾸려면 그 프림의 instanceable을 해제하거나 배리언트를 다르게 선택해야 합니다.
- **B.** Edit the instance proxy directly / 인스턴스 프록시를 직접 편집
  - [오답 · 함정: 프록시 편집] 인스턴스 프록시는 개별 편집할 수 없습니다. 정답의 근거: 하나만 바꾸려면 인스턴싱 해제나 배리언트입니다.
- **C.** Edit the shared prototype / 공유 프로토타입을 편집
  - [오답 · 함정: 전체 변경] 5,000개가 모두 바뀝니다. 정답의 근거: 하나만 바꾸려면 인스턴싱 해제나 배리언트입니다.
- **D.** Add a sublayer per rack / 선반마다 서브레이어 추가
  - [오답 · 함정: 레이어] 프록시 편집 제약을 풀지 못합니다. 정답의 근거: 하나만 바꾸려면 인스턴싱 해제나 배리언트입니다.

<details><summary>종합 해설</summary>

정답: A. 하나만 바꾸려면 인스턴싱 해제나 배리언트입니다.  
  
왜 그런가요?  
인스턴스 루트 아래 자식들은 '인스턴스 프록시'로, 개별 편집이 불가능합니다. 특정 선반 하나의 내부 부품만 바꾸려면 그 프림의 instanceable을 해제하거나 배리언트를 다르게 선택해야 합니다.  
  
기억 팁: 메모하려면 내 책을 따로.  
  
다시 볼 곳: 레슨 「대규모 씬 확장성: 페이로드와 인스턴싱」 4단계 '인스턴스 프록시는 편집할 수 없다', 쉬운 비유: 도서관의 복사본과 대출

</details>

### Q-D4-185 · 4.6 · Intermediate · 분석 · doc-verified

A QA script using stage.Traverse() reports that no instanced rack contains any shelves. Why?

> stage.Traverse()를 쓰는 QA 스크립트가 인스턴스 선반 안에 선반판이 하나도 없다고 보고합니다. 이유는 무엇입니까?

- **A.** Shelves need a payload / 선반판마다 페이로드가 꼭 필요함
  - [오답 · 함정: 페이로드] 페이로드와 관계없습니다. 정답의 근거: 기본 Traverse()는 인스턴스 내부를 돌지 않습니다.
- **B.** Instancing deletes children / 인스턴싱이 자식 프림을 지워 버림
  - [오답 · 함정: 삭제 오해] 자식은 공유될 뿐 지워지지 않습니다. 정답의 근거: 기본 Traverse()는 인스턴스 내부를 돌지 않습니다.
- **C.** The racks failed to load / 선반 에셋이 아예 로드되지 않았음
  - [오답 · 함정: 로드] 증상은 순회 방식 때문입니다. 정답의 근거: 기본 Traverse()는 인스턴스 내부를 돌지 않습니다.
- **D.** Traverse() skips proxies / Traverse()가 프록시 생략 ✅
  - [정답] 기본 Traverse()는 인스턴스 프록시를 따라 내려가지 않으므로 스크립트가 인스턴스 내부를 찾지 못할 수 있습니다.

<details><summary>종합 해설</summary>

정답: D. 기본 Traverse()는 인스턴스 내부를 돌지 않습니다.  
  
왜 그런가요?  
또 기본 Traverse()는 인스턴스 프록시를 따라 내려가지 않으므로, 스크립트가 인스턴스 내부를 찾지 못할 수 있습니다.  
  
기억 팁: 돌려 보는 책은 목록에 안 뜬다.  
  
다시 볼 곳: 레슨 「대규모 씬 확장성: 페이로드와 인스턴싱」 4단계 '인스턴스 프록시는 편집할 수 없다'

</details>

### Q-D4-186 · 4.6 · Intermediate · 분석 · doc-verified

All racks are instanceable, but half select size='tall' and half 'short'. How many prototypes should you expect?

> 모든 선반이 instanceable인데 절반은 size='tall', 절반은 'short'를 선택합니다. 프로토타입은 몇 개를 예상해야 합니까?

- **A.** Zero; variants block it / 0개, 배리언트가 막음
  - [오답 · 함정: 금지 오해] 배리언트가 있어도 인스턴싱됩니다. 정답의 근거: 컴포지션 종류마다 프로토타입이 생깁니다.
- **B.** One shared by all racks / 모든 선반이 하나 공유
  - [오답 · 함정: 단일] 컴포지션이 다르면 따로 생깁니다. 정답의 근거: 컴포지션 종류마다 프로토타입이 생깁니다.
- **C.** One per rack instance / 선반마다 하나씩
  - [오답 · 함정: 공유 없음] 같은 선택끼리는 공유합니다. 정답의 근거: 컴포지션 종류마다 프로토타입이 생깁니다.
- **D.** Two, one per choice / 두 개, 선택마다 하나 ✅
  - [정답] 배리언트 선택이 다르면 컴포지션이 달라지므로 별도 프로토타입이 생깁니다.

<details><summary>종합 해설</summary>

정답: D. 컴포지션 종류마다 프로토타입이 생깁니다.  
  
왜 그런가요?  
인스턴스 루트(instanceable 프림 자체)는 배리언트 선택 같은 오피니언도 작성할 수 있습니다. 배리언트 선택이 다르면 컴포지션이 달라지므로 별도 프로토타입이 생깁니다.  
  
기억 팁: 판본이 둘이면 원본도 둘.  
  
다시 볼 곳: 레슨 「대규모 씬 확장성: 페이로드와 인스턴싱」 3단계 '인스턴스 루트는 각자 다를 수 있다'

</details>

### Q-D4-187 · 4.6 · Intermediate · 적용 · doc-verified

A city scene has 2,000 identical buildings that should be unloaded until needed, and shared when loaded. Which combination fits?

> 도시 씬에 똑같은 건물 2,000채가 있고, 필요할 때까지 언로드하고 로드되면 공유해야 합니다. 어떤 조합이 맞습니까?

- **A.** Payloads only, no instancing / 페이로드만, 인스턴싱 없음
  - [오답 · 함정: 공유 누락] 로드된 뒤 공유가 안 됩니다. 정답의 근거: 두 기능은 함께 쓸 수 있습니다.
- **B.** Instances with payloads inside / 페이로드를 품은 인스턴스 ✅
  - [정답] 페이로드와 인스턴싱은 함께 쓸 수 있습니다(인스턴스 안에 페이로드). 효과는 실제 규모의 대표 씬에서 측정합니다.
- **C.** Instancing only, no payloads / 인스턴싱만, 페이로드 없음
  - [오답 · 함정: 로드 제어 누락] 필요할 때까지 미루지 못합니다. 정답의 근거: 두 기능은 함께 쓸 수 있습니다.
- **D.** One sublayer per building / 건물마다 서브레이어
  - [오답 · 함정: 레이어] 로드 제어도 공유도 안 됩니다. 정답의 근거: 두 기능은 함께 쓸 수 있습니다.

<details><summary>종합 해설</summary>

정답: B. 두 기능은 함께 쓸 수 있습니다.  
  
왜 그런가요?  
페이로드와 인스턴싱은 함께 쓸 수 있으며(인스턴스 안에 페이로드), 효과는 실제 규모의 대표 씬에서 측정해야 합니다.  
  
기억 팁: 서고에 두되, 꺼내면 돌려 보기.  
  
다시 볼 곳: 레슨 「대규모 씬 확장성: 페이로드와 인스턴싱」 6단계 '포인트 인스턴서와 조합'

</details>

### Q-D4-188 · 4.6 · Intermediate · 분석 · doc-verified

A lead claims payloads and instancing are two names for the same optimization. Why is that wrong?

> 리드가 페이로드와 인스턴싱은 같은 최적화의 두 이름이라고 주장합니다. 왜 틀렸습니까?

- **A.** Neither exists in OpenUSD / 둘 다 OpenUSD에 없다
  - [오답 · 함정: 부정] 둘 다 핵심 기능입니다. 정답의 근거: 로드 제어와 공유는 다른 문제입니다.
- **B.** Payloads are only for textures / 페이로드는 텍스처 전용
  - [오답 · 함정: 범위 오해] 페이로드는 씬 일부의 로드를 제어합니다. 정답의 근거: 로드 제어와 공유는 다른 문제입니다.
- **C.** Instancing is only for lights / 인스턴싱은 조명 전용
  - [오답 · 함정: 범위 오해] 반복 에셋 전반에 씁니다. 정답의 근거: 로드 제어와 공유는 다른 문제입니다.
- **D.** They solve different problems / 서로 다른 문제를 푼다 ✅
  - [정답] 페이로드는 무엇을 로드할지 제어하고, 인스턴싱은 로드된 것을 공유합니다. 같은 문제를 푼다고 생각하는 것은 흔한 실수입니다.

<details><summary>종합 해설</summary>

정답: D. 로드 제어와 공유는 다른 문제입니다.  
  
왜 그런가요?  
페이로드는 '무엇을 로드할지' 제어하고, 인스턴싱은 '로드된 것을 공유'합니다.  
  
기억 팁: 서고와 돌려 보기는 다르다.  
  
다시 볼 곳: 레슨 「대규모 씬 확장성: 페이로드와 인스턴싱」 핵심 먼저: 3줄 요약

</details>

### Q-D4-189 · 4.6 · Intermediate · 적용 · doc-verified

A forest needs 300,000 simple trees, while a plant needs 5,000 detailed robot cells with editable roots. Which pairing fits?

> 숲에는 단순한 나무 30만 그루가, 공장에는 루트를 편집할 수 있는 정밀 로봇 셀 5,000개가 필요합니다. 어떤 짝이 맞습니까?

- **A.** Trees: instancing; cells: PointInstancer / 나무: 인스턴싱, 셀: 포인트 인스턴서
  - [오답 · 함정: 뒤바뀜] 짝이 뒤바뀌었습니다. 정답의 근거: 단순 대량 = 포인트 인스턴서, 복잡 반복 = 인스턴싱입니다.
- **B.** Trees: PointInstancer; cells: instancing / 나무: 포인트 인스턴서, 셀: 인스턴싱 ✅
  - [정답] 수만~수백만 개의 단순 복제는 포인트 인스턴서, 각자 위치와 오피니언을 가진 복잡한 반복 에셋은 씬그래프 인스턴싱이 맞습니다.
- **C.** Both: one payload per item / 둘 다 항목마다 페이로드
  - [오답 · 함정: 페이로드] 공유가 되지 않습니다. 정답의 근거: 단순 대량 = 포인트 인스턴서, 복잡 반복 = 인스턴싱입니다.
- **D.** Both: plain references only / 둘 다 일반 레퍼런스만
  - [오답 · 함정: 공유 누락] instanceable 없이 공유되지 않습니다. 정답의 근거: 단순 대량 = 포인트 인스턴서, 복잡 반복 = 인스턴싱입니다.

<details><summary>종합 해설</summary>

정답: B. 단순 대량 = 포인트 인스턴서, 복잡 반복 = 인스턴싱입니다.  
  
왜 그런가요?  
수만~수백만 개의 단순 복제(나무, 볼트, 파티클)는 배열로 위치를 저장하는 포인트 인스턴서(UsdGeomPointInstancer)가 적합합니다. 인스턴스 루트(instanceable 프림 자체)는 각자의 위치(transform)를 가지며, 배리언트 선택 같은 오피니언도 작성할 수 있습니다.  
  
기억 팁: 점 배열 vs 공유 구조.  
  
다시 볼 곳: 레슨 「대규모 씬 확장성: 페이로드와 인스턴싱」 3단계 '인스턴스 루트는 각자 다를 수 있다', 6단계 '포인트 인스턴서와 조합'

</details>

### Q-D4-190 · 4.6 · Intermediate · 분석 · doc-verified

After enabling instancing on a test scene of 10 racks, the team reports a 70% gain and wants to ship. What does the lesson add?

> 선반 10개짜리 시험 씬에 인스턴싱을 켜고 70% 개선을 보고한 팀이 바로 적용하려 합니다. 레슨은 무엇을 덧붙입니까?

- **A.** Disable it to be safe / 안전하게 끈다
  - [오답 · 함정: 과잉 반응] 근거 없이 되돌리는 것입니다. 정답의 근거: 효과는 대표 씬에서 확인합니다.
- **B.** Ship; small tests are enough / 적용, 작은 시험으로 충분
  - [오답 · 함정: 일반화] 작은 씬 결과는 보장되지 않습니다. 정답의 근거: 효과는 대표 씬에서 확인합니다.
- **C.** Measure on a real-scale scene / 실제 규모 대표 씬에서 측정 ✅
  - [정답] 페이로드와 인스턴싱의 효과는 실제 규모의 대표 씬에서 측정해야 합니다. 효과는 대표 씬에서 확인합니다.
- **D.** Add payloads everywhere too / 페이로드도 전부 추가
  - [오답 · 함정: 일괄 적용] 측정 없이 기능을 더하는 것입니다. 정답의 근거: 효과는 대표 씬에서 확인합니다.

<details><summary>종합 해설</summary>

정답: C. 효과는 대표 씬에서 확인합니다.  
  
왜 그런가요?  
페이로드와 인스턴싱은 함께 쓸 수 있으며(인스턴스 안에 페이로드), 효과는 실제 규모의 대표 씬에서 측정해야 합니다.  
  
기억 팁: 실전 크기로 재측정.  
  
다시 볼 곳: 레슨 「대규모 씬 확장성: 페이로드와 인스턴싱」 6단계 '포인트 인스턴서와 조합'

</details>

### Q-D4-191 · 4.6 · Advanced · 분석 · 심화 · code-verified

Four racks reference one asset. The script counts prototypes before and after marking them instanceable, then after one rack picks a different variant. What does this code print?

> 선반 4개가 에셋 하나를 레퍼런스합니다. 스크립트가 instanceable 지정 전후, 그리고 한 선반이 다른 배리언트를 고른 뒤 프로토타입 수를 셉니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
rack = Sdf.Layer.CreateAnonymous("rack.usda")
lib = Usd.Stage.Open(rack)
root = lib.DefinePrim("/Rack"); lib.SetDefaultPrim(root)
size = root.GetVariantSets().AddVariantSet("size")
for v in ["short", "tall"]:
    size.AddVariant(v); size.SetVariantSelection(v)
    with size.GetVariantEditContext():
        lib.DefinePrim(f"/Rack/Shelf_{v}")
size.SetVariantSelection("short")
store = Usd.Stage.CreateInMemory()
for i in range(4):
    store.DefinePrim(f"/Store/Rack_{i}").GetReferences().AddReference(rack.identifier)
counts = [len(store.GetPrototypes())]
for i in range(4):
    store.GetPrimAtPath(f"/Store/Rack_{i}").SetInstanceable(True)
counts.append(len(store.GetPrototypes()))
store.GetPrimAtPath("/Store/Rack_3").GetVariantSets().GetVariantSet("size").SetVariantSelection("tall")
counts.append(len(store.GetPrototypes()))
print(*counts)
```

- **A.** 0 1 1
  - [오답 · 함정: 배리언트 무시] 배리언트 선택이 다르면 별도 프로토타입이 생깁니다.
- **B.** 4 1 2
  - [오답 · 함정: 레퍼런스 = 공유 착각] 레퍼런스만으로는 프로토타입이 생기지 않습니다.
- **C.** 0 1 2 ✅
  - [정답] 레퍼런스만 하면 공유되지 않아 0개, instanceable 지정 후 1개, 한 선반의 배리언트가 달라지면 컴포지션이 달라져 2개가 됩니다.
- **D.** 0 4 4
  - [오답 · 함정: 공유 없음 착각] 같은 컴포지션끼리는 하나를 공유합니다. 정답의 근거: instanceable과 컴포지션 동일성이 공유를 정합니다.

<details><summary>종합 해설</summary>

정답: C. instanceable과 컴포지션 동일성이 공유를 정합니다.  
  
왜 그런가요?  
레퍼런스만 쓰고 instanceable을 지정하지 않으면 구조가 공유되지 않습니다. 배리언트 선택이 다르면 컴포지션이 달라지므로 별도 프로토타입이 생깁니다.  
  
기억 팁: 스위치 → 공유, 판본 차이 → 원본 추가.  
  
다시 볼 곳: 레슨 「대규모 씬 확장성: 페이로드와 인스턴싱」 3단계 '인스턴스 루트는 각자 다를 수 있다', 5단계 '레퍼런스 ≠ 자동 공유'

</details>

### Q-D4-192 · 4.6 · Advanced · 분석 · 심화 · code-verified

A QA script counts prims with the default traversal and with instance proxies included, then checks one child. What does this code print?

> QA 스크립트가 기본 순회와 인스턴스 프록시를 포함한 순회로 프림 수를 세고, 자식 하나를 확인합니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
unit = Sdf.Layer.CreateAnonymous("unit.usda")
lib = Usd.Stage.Open(unit)
lib.SetDefaultPrim(lib.DefinePrim("/Unit")); lib.DefinePrim("/Unit/Shelf")
hall = Usd.Stage.CreateInMemory()
for i in range(4):
    bay = hall.DefinePrim(f"/Hall/Bay_{i}")
    bay.GetReferences().AddReference(unit.identifier)
    bay.SetInstanceable(True)
plain = len(list(hall.Traverse()))
deep = len(list(hall.Traverse(Usd.TraverseInstanceProxies())))
print(plain, deep, hall.GetPrimAtPath("/Hall/Bay_0/Shelf").IsInstanceProxy())
```

- **A.** 5 9 True ✅
  - [정답] 기본 Traverse()는 /Hall과 인스턴스 루트 4개만 돌아 5개이고, 프록시를 포함하면 각 선반판 4개가 더해져 9개입니다. 자식은 인스턴스 프록시입니다.
- **B.** 9 9 True
  - [오답 · 함정: 프록시 포함 착각] 기본 Traverse()는 인스턴스 프록시를 따라 내려가지 않습니다.
- **C.** 5 5 False
  - [오답 · 함정: 자식 없음 착각] 프록시 순회를 켜면 자식이 보입니다. 정답의 근거: 기본 순회는 인스턴스 내부를 건너뜁니다.
- **D.** 5 9 False
  - [오답 · 함정: 프록시 판정 착각] 인스턴스 아래 자식은 인스턴스 프록시입니다.

<details><summary>종합 해설</summary>

정답: A. 기본 순회는 인스턴스 내부를 건너뜁니다.  
  
왜 그런가요?  
인스턴스 아래 자식은 인스턴스 프록시라서 개별 편집할 수 없고 기본 Traverse()에도 나오지 않습니다.  
  
기억 팁: 목록에 안 뜨는 공유본.  
  
다시 볼 곳: 레슨 「대규모 씬 확장성: 페이로드와 인스턴싱」 4단계 '인스턴스 프록시는 편집할 수 없다', 핵심 먼저: 3줄 요약

</details>

### Q-D4-193 · 4.6 · Advanced · 분석 · doc-verified

A warehouse twin has 5,000 identical racks (each needing its own position), 1 million bolts, and remote zones rarely viewed. Which plan matches the lesson?

> 창고 트윈에 각자 위치가 필요한 똑같은 선반 5,000개, 볼트 100만 개, 거의 보지 않는 원격 구역이 있습니다. 레슨에 맞는 계획은 무엇입니까?

- **A.** Reference racks without instanceable / instanceable 없이 선반 레퍼런스
  - [오답 · 함정: 공유 누락] 레퍼런스만으로는 공유되지 않습니다. 정답의 근거: 문제마다 맞는 도구를 고릅니다.
- **B.** Payload everything; nothing else / 모두 페이로드, 다른 것 없음
  - [오답 · 함정: 단일 처방] 공유와 대량 복제 문제가 남습니다. 정답의 근거: 문제마다 맞는 도구를 고릅니다.
- **C.** Instance, PointInstancer, payloads / 인스턴싱·포인트 인스턴서·페이로드 ✅
  - [정답] 반복 선반은 instanceable로 공유하고, 단순 대량 볼트는 포인트 인스턴서, 거의 안 보는 구역은 페이로드로 로드를 미룹니다.
- **D.** Make each bolt an instanceable prim / 볼트마다 instanceable 프림
  - [오답 · 함정: 과도한 프림] 100만 개 단순 복제는 포인트 인스턴서가 적합합니다.

<details><summary>종합 해설</summary>

정답: C. 문제마다 맞는 도구를 고릅니다.  
  
왜 그런가요?  
같은 에셋을 레퍼런스하는 프림에 instanceable = true를 지정해야 프로토타입을 공유합니다. 수만~수백만 개의 단순 복제(나무, 볼트, 파티클)는 포인트 인스턴서(UsdGeomPointInstancer)가 적합합니다. 페이로드는 '무엇을 로드할지' 제어합니다.  
  
기억 팁: 공유·점 배열·서고.  
  
다시 볼 곳: 레슨 「대규모 씬 확장성: 페이로드와 인스턴싱」 6단계 '포인트 인스턴서와 조합', 핵심 먼저: 3줄 요약

</details>

### Q-D4-194 · 4.6 · Advanced · 분석 · 심화 · code-verified

A script tries to author an attribute on a shelf under an instanced rack. What does this code print?

> 스크립트가 인스턴스 선반 아래 선반판에 어트리뷰트를 작성하려 합니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
unit = Sdf.Layer.CreateAnonymous("unit.usda")
lib = Usd.Stage.Open(unit)
lib.SetDefaultPrim(lib.DefinePrim("/Unit")); lib.DefinePrim("/Unit/Board")
depot = Usd.Stage.CreateInMemory()
rack = depot.DefinePrim("/Depot/Rack_0420")
rack.GetReferences().AddReference(unit.identifier)
rack.SetInstanceable(True)
board = depot.GetPrimAtPath("/Depot/Rack_0420/Board")
try:
    board.CreateAttribute("paint", Sdf.ValueTypeNames.String).Set("red")
    result = "edited"
except Exception:
    result = "blocked"
print(result, board.IsInstanceProxy())
```

- **A.** edited True
  - [오답 · 함정: 편집 가능 착각] 인스턴스 프록시는 개별 편집할 수 없습니다. 정답의 근거: 인스턴스 프록시는 편집할 수 없습니다.
- **B.** blocked True ✅
  - [정답] 인스턴스 프록시에는 오피니언을 작성할 수 없어 오류가 나고(blocked), 해당 프림은 인스턴스 프록시로 확인됩니다.
- **C.** edited False
  - [오답 · 함정: 프록시 아님 착각] 인스턴스 아래 자식은 프록시입니다. 정답의 근거: 인스턴스 프록시는 편집할 수 없습니다.
- **D.** blocked False
  - [오답 · 함정: 판정 착각] IsInstanceProxy()는 True입니다. 정답의 근거: 인스턴스 프록시는 편집할 수 없습니다.

<details><summary>종합 해설</summary>

정답: B. 인스턴스 프록시는 편집할 수 없습니다.  
  
왜 그런가요?  
인스턴스 루트 아래 자식들은 '인스턴스 프록시'로, 개별 편집이 불가능합니다. 특정 선반 하나의 내부 부품만 바꾸려면 그 프림의 instanceable을 해제하거나 배리언트를 다르게 선택해야 합니다.  
  
기억 팁: 공유본엔 메모 금지.  
  
다시 볼 곳: 레슨 「대규모 씬 확장성: 페이로드와 인스턴싱」 4단계 '인스턴스 프록시는 편집할 수 없다'

</details>

### Q-D4-195 · 4.7 · Beginner · 기억 · doc-verified

A robotics firm's OpenUSD adoption case lists the current problem, proposed change, expected result, and cost. Which two elements are still missing?

> 한 로봇 회사의 OpenUSD 도입 사례에 현재 문제, 제안 변경, 기대 결과, 비용이 들어 있습니다. 아직 빠진 두 요소는 무엇입니까?

- **A.** Logo design and slogan / 로고 디자인과 슬로건
  - [오답 · 함정: 홍보물] 홍보 요소는 여섯 요소에 들지 않습니다. 정답의 근거: 여섯 요소: 문제·변경·결과·비용·증거·대안입니다.
- **B.** Acceptance evidence, fallback / 수용 증거와 대안 ✅
  - [정답] 도입 사례는 현재 문제(기준값), 제안 변경, 기대 결과, 비용, 수용 증거, 대안의 여섯 요소로 이루어집니다. 남은 둘은 수용 증거와 대안입니다.
- **C.** Render images and a demo / 렌더 이미지와 데모
  - [오답 · 함정: 이미지] 멋진 렌더 이미지는 사례의 증거가 아닙니다. 정답의 근거: 여섯 요소: 문제·변경·결과·비용·증거·대안입니다.
- **D.** Team photos and staff job titles / 팀 사진과 직함
  - [오답 · 함정: 무관] 팀 소개는 의사결정 근거가 아닙니다. 정답의 근거: 여섯 요소: 문제·변경·결과·비용·증거·대안입니다.

<details><summary>종합 해설</summary>

정답: B. 여섯 요소: 문제·변경·결과·비용·증거·대안입니다.  
  
왜 그런가요?  
도입 사례 = 현재 문제(기준값), 제안 변경, 기대 결과, 비용, 수용 증거, 대안의 여섯 요소입니다. 목록에 없는 두 가지는 성공 판단 기준(수용 증거)과 실패 시 계획(대안)입니다.  
  
기억 팁: 문·변·결·비·증·대.  
  
다시 볼 곳: 레슨 「신뢰할 수 있는 도입 사례 만들기」 핵심 먼저: 3줄 요약

</details>

### Q-D4-196 · 4.7 · Beginner · 기억 · doc-verified

Before piloting layered cell assembly, an engineer records that layout changes currently take 3 days on average. What is this number called in the adoption case?

> 레이어 기반 셀 조립을 시범 운영하기 전에 엔지니어가 레이아웃 변경 반영에 현재 평균 3일이 걸린다고 기록했습니다. 도입 사례에서 이 수치를 무엇이라고 합니까?

- **A.** The success target / 성공 목표치
  - [오답 · 함정: 목표 혼동] 3일은 목표가 아니라 지금 측정한 값입니다. 정답의 근거: 변경 전 측정값 = 기준값입니다.
- **B.** The fallback plan / 대안 계획
  - [오답 · 함정: 대안 혼동] 대안은 기준 미달 시 되돌리기·축소 계획입니다. 정답의 근거: 변경 전 측정값 = 기준값입니다.
- **C.** The license cost / 라이선스 비용
  - [오답 · 함정: 비용 혼동] 비용은 라이선스·변환기·교육 등입니다. 정답의 근거: 변경 전 측정값 = 기준값입니다.
- **D.** The baseline / 기준값 ✅
  - [정답] 변경 전에 측정한 현재 수준을 기준값(baseline)이라고 합니다. 현재 문제 요소에서 기준값을 측정해 제시합니다.

<details><summary>종합 해설</summary>

정답: D. 변경 전 측정값 = 기준값입니다.  
  
왜 그런가요?  
현재 문제: 지금 무엇이 문제인가? 기준값(baseline)을 측정해 제시합니다. 평균 3일은 변경 전에 잰 현재 수준이므로 기준값입니다.  
  
기억 팁: 시작 몸무게.  
  
다시 볼 곳: 레슨 「신뢰할 수 있는 도입 사례 만들기」 1단계 '현재 문제와 기준값', 시험 영어

</details>

### Q-D4-197 · 4.7 · Beginner · 이해 · doc-verified

A manager announces, 'We converted 1,000 files to USD, so the pilot succeeded.' What kind of figure is this?

> 관리자가 'USD 파일 1,000개를 변환했으니 파일럿은 성공'이라고 발표했습니다. 이 수치는 어떤 종류입니까?

- **A.** Activity, not outcome / 결과가 아닌 활동 수치 ✅
  - [정답] '변환된 파일 수'는 활동 수치이며, 목표로 한 지연이 줄었다는 증거가 아닙니다.
- **B.** A verified outcome metric / 검증된 결과 지표
  - [오답 · 함정: 결과 혼동] 파일 수는 지연 감소를 보여 주지 않습니다. 정답의 근거: 파일 수는 활동 수치입니다.
- **C.** A measured baseline value / 측정된 기준값
  - [오답 · 함정: 기준값 혼동] 기준값은 변경 전 현재 수준입니다. 정답의 근거: 파일 수는 활동 수치입니다.
- **D.** A complete acceptance test / 완료된 수용 테스트 결과
  - [오답 · 함정: 증거 혼동] 수용 증거는 결과 기준으로 정합니다. 정답의 근거: 파일 수는 활동 수치입니다.

<details><summary>종합 해설</summary>

정답: A. 파일 수는 활동 수치입니다.  
  
왜 그런가요?  
'변환된 파일 수', '교육 이수 인원' 같은 활동 수치도 목표로 한 지연이 줄었다는 증거가 아닙니다. 핸드오프 시간처럼 결과를 측정해야 합니다.  
  
기억 팁: 헬스장 30번은 증거가 아니다.  
  
다시 볼 곳: 레슨 「신뢰할 수 있는 도입 사례 만들기」 4단계 '이미지와 활동 수치는 증거가 아니다'

</details>

### Q-D4-198 · 4.7 · Beginner · 이해 · doc-verified

In the diet-plan analogy, what does 'I went to the gym 30 times' correspond to?

> 다이어트 계획서 비유에서 '헬스장에 30번 갔다'는 무엇에 해당합니까?

- **A.** The starting weight / 시작 몸무게
  - [오답 · 함정: 기준값] 시작 몸무게는 기준값에 해당합니다. 정답의 근거: 헬스장 방문 횟수 = 활동 수치입니다.
- **B.** An activity count / 활동 수치 ✅
  - [정답] '운동복을 샀다'나 '헬스장에 30번 갔다'는 다이어트 성공의 증거가 아닙니다. 도입 사례의 활동 수치에 해당합니다.
- **C.** The fallback diet / 바꿀 식단 계획
  - [오답 · 함정: 대안] 식단 변경 계획은 대안에 해당합니다. 정답의 근거: 헬스장 방문 횟수 = 활동 수치입니다.
- **D.** The weight target / 목표 몸무게
  - [오답 · 함정: 목표] 목표 몸무게는 기대 결과에 해당합니다. 정답의 근거: 헬스장 방문 횟수 = 활동 수치입니다.

<details><summary>종합 해설</summary>

정답: B. 헬스장 방문 횟수 = 활동 수치입니다.  
  
왜 그런가요?  
'운동복을 샀다'나 '헬스장에 30번 갔다'는 다이어트 성공의 증거가 아닙니다. 몸무게 변화라는 결과를 봐야 하듯, 도입 사례도 결과를 측정합니다.  
  
기억 팁: 운동복은 증거가 아니다.  
  
다시 볼 곳: 레슨 「신뢰할 수 있는 도입 사례 만들기」 쉬운 비유: 다이어트 계획서

</details>

### Q-D4-199 · 4.7 · Beginner · 기억 · doc-verified

A plant's proposal lists converter development, tool licenses, and training hours. Which element of the adoption case is this?

> 한 공장의 제안서에 변환기 개발, 툴 라이선스, 교육 시간이 나열되어 있습니다. 도입 사례의 어떤 요소입니까?

- **A.** Cost / 비용 ✅
  - [정답] 비용 요소에는 툴 라이선스, 변환기 개발, 교육, 유지보수가 들어갑니다.
- **B.** Expected result / 기대 결과
  - [오답 · 함정: 결과] 기대 결과는 좋아질 지표와 측정 방법입니다. 정답의 근거: 라이선스·변환기·교육 = 비용입니다.
- **C.** Acceptance evidence / 수용 증거
  - [오답 · 함정: 증거] 수용 증거는 성공 판단 기준입니다. 정답의 근거: 라이선스·변환기·교육 = 비용입니다.
- **D.** Baseline / 기준값
  - [오답 · 함정: 기준값] 기준값은 변경 전 측정값입니다. 정답의 근거: 라이선스·변환기·교육 = 비용입니다.

<details><summary>종합 해설</summary>

정답: A. 라이선스·변환기·교육 = 비용입니다.  
  
왜 그런가요?  
비용: 툴 라이선스, 변환기 개발, 교육, 유지보수. 제안서의 세 항목은 모두 도입에 드는 비용입니다.  
  
기억 팁: 돈과 시간은 비용 칸.  
  
다시 볼 곳: 레슨 「신뢰할 수 있는 도입 사례 만들기」 3단계 '비용, 수용 증거, 대안'

</details>

### Q-D4-200 · 4.7 · Beginner · 기억 · doc-verified

A proposal says, 'If the pilot line does not reach one day, we shrink the scope to one cell or roll back.' Which element is this?

> 제안서에 '파일럿 라인이 1일에 못 미치면 범위를 셀 하나로 줄이거나 되돌린다'고 적혀 있습니다. 어떤 요소입니까?

- **A.** Baseline / 기준값
  - [오답 · 함정: 기준값] 기준값은 변경 전 측정값입니다. 정답의 근거: 미달 시 되돌리기·축소 = 대안입니다.
- **B.** Fallback plan / 대안 ✅
  - [정답] 대안(fallback)은 기준을 충족하지 못하면 어떻게 되돌리거나 축소하는지를 정한 계획입니다.
- **C.** Proposed change / 제안 변경
  - [오답 · 함정: 변경] 제안 변경은 적용할 기능과 범위입니다. 정답의 근거: 미달 시 되돌리기·축소 = 대안입니다.
- **D.** Cost estimate / 비용 추정
  - [오답 · 함정: 비용] 비용은 라이선스·교육 등입니다. 정답의 근거: 미달 시 되돌리기·축소 = 대안입니다.

<details><summary>종합 해설</summary>

정답: B. 미달 시 되돌리기·축소 = 대안입니다.  
  
왜 그런가요?  
대안(fallback): 기준을 충족하지 못하면 어떻게 되돌리거나 축소하는가. 범위 축소와 되돌리기를 미리 정해 둔 문장이므로 대안입니다.  
  
기억 팁: 안 되면 식단을 바꾼다.  
  
다시 볼 곳: 레슨 「신뢰할 수 있는 도입 사례 만들기」 3단계 '비용, 수용 증거, 대안'

</details>

### Q-D4-201 · 4.7 · Beginner · 이해 · doc-verified

A vendor presents a single stunning render of a factory twin as its whole adoption case. What is the problem?

> 벤더가 공장 트윈의 멋진 렌더 이미지 한 장을 도입 사례 전부로 제시했습니다. 무엇이 문제입니까?

- **A.** Nothing; it proves value / 문제없음, 가치 증명됨
  - [오답 · 함정: 과신] 이미지는 결과를 증명하지 못합니다. 정답의 근거: 렌더 이미지는 사례가 아닙니다.
- **B.** Renders must be animated / 렌더는 애니메이션이어야 함
  - [오답 · 함정: 형식] 형식이 아니라 증거가 문제입니다. 정답의 근거: 렌더 이미지는 사례가 아닙니다.
- **C.** It needs more renders / 렌더가 더 많아야 함
  - [오답 · 함정: 양] 이미지를 늘려도 증거가 되지 않습니다. 정답의 근거: 렌더 이미지는 사례가 아닙니다.
- **D.** An image is not evidence / 이미지는 증거가 아님 ✅
  - [정답] 멋진 렌더 이미지 한 장은 사례가 아닙니다. 결과를 측정한 수치가 있어야 합니다.

<details><summary>종합 해설</summary>

정답: D. 렌더 이미지는 사례가 아닙니다.  
  
왜 그런가요?  
멋진 렌더 이미지 한 장은 사례가 아닙니다. 렌더 이미지나 활동 수치가 아니라 핸드오프 시간, 재작업 건수 같은 결과를 측정합니다.  
  
기억 팁: 사진보다 체중계.  
  
다시 볼 곳: 레슨 「신뢰할 수 있는 도입 사례 만들기」 4단계 '이미지와 활동 수치는 증거가 아니다', 핵심 먼저: 3줄 요약

</details>

### Q-D4-202 · 4.7 · Beginner · 이해 · doc-verified

A proposal states, 'If the pilot line reflects layout changes in one day or less, we call it a success.' Which element is this?

> 제안서에 '파일럿 라인에서 레이아웃 변경을 1일 이하로 반영하면 성공으로 본다'고 적혀 있습니다. 어떤 요소입니까?

- **A.** Cost breakdown / 비용 내역
  - [오답 · 함정: 비용] 비용은 라이선스·교육 등입니다. 정답의 근거: 성공 판단 기준 = 수용 증거입니다.
- **B.** Baseline measurement / 기준값 측정
  - [오답 · 함정: 기준값] 기준값은 변경 전 현재 수준입니다. 정답의 근거: 성공 판단 기준 = 수용 증거입니다.
- **C.** Proposed change / 제안 변경
  - [오답 · 함정: 변경] 제안 변경은 기능과 적용 범위입니다. 정답의 근거: 성공 판단 기준 = 수용 증거입니다.
- **D.** Acceptance evidence / 수용 증거 ✅
  - [정답] 수용 증거는 어떤 결과가 나오면 성공으로 판단하는지를 미리 정한 것입니다.

<details><summary>종합 해설</summary>

정답: D. 성공 판단 기준 = 수용 증거입니다.  
  
왜 그런가요?  
수용 증거: 어떤 결과가 나오면 성공으로 판단하는가. 레슨 예시도 '수용 증거: 파일럿 1라인에서 1일 이하면 성공'입니다.  
  
기억 팁: 합격선을 먼저 긋는다.  
  
다시 볼 곳: 레슨 「신뢰할 수 있는 도입 사례 만들기」 3단계 '비용, 수용 증거, 대안', 그림으로 보기

</details>

### Q-D4-203 · 4.7 · Intermediate · 적용 · doc-verified

A team adopted per-team layers to cut handoff delays between design and simulation. Which metric should the adoption case report?

> 한 팀이 설계와 시뮬레이션 사이 핸드오프 지연을 줄이려고 팀별 레이어를 도입했습니다. 도입 사례는 어떤 지표를 보고해야 합니까?

- **A.** Staff who finished training / 교육 이수 인원
  - [오답 · 함정: 활동] 교육 이수 인원은 활동 수치입니다. 정답의 근거: 목표와 같은 결과 지표를 잽니다.
- **B.** Number of layers created / 생성한 레이어 수
  - [오답 · 함정: 활동] 레이어 수는 활동 수치입니다. 정답의 근거: 목표와 같은 결과 지표를 잽니다.
- **C.** Average handoff time / 평균 핸드오프 시간 ✅
  - [정답] 목표가 핸드오프 지연 감소이므로 핸드오프 시간이라는 결과를 측정해야 합니다.
- **D.** Files converted to USD / USD로 변환한 파일 수
  - [오답 · 함정: 활동] 변환 파일 수는 활동 수치입니다. 정답의 근거: 목표와 같은 결과 지표를 잽니다.

<details><summary>종합 해설</summary>

정답: C. 목표와 같은 결과 지표를 잽니다.  
  
왜 그런가요?  
렌더 이미지나 활동 수치가 아니라 핸드오프 시간, 재작업 건수 같은 결과를 측정합니다. 레이어 수·교육 인원·변환 파일 수는 모두 활동 수치입니다.  
  
기억 팁: 줄이려던 그것을 잰다.  
  
다시 볼 곳: 레슨 「신뢰할 수 있는 도입 사례 만들기」 핵심 먼저: 3줄 요약

</details>

### Q-D4-204 · 4.7 · Intermediate · 분석 · doc-verified

A pilot cut layout updates from 3 days to 2, but the agreed target was 1 day. What should the team do?

> 파일럿에서 레이아웃 반영이 3일에서 2일로 줄었지만 합의한 목표는 1일이었습니다. 팀은 어떻게 해야 합니까?

- **A.** Show training counts as success / 교육 인원을 성공으로 제시
  - [오답 · 함정: 활동 수치] 활동 수치로 성공을 주장하는 것입니다. 정답의 근거: 미달이면 정직 보고 + 정해 둔 대안입니다.
- **B.** Redefine the baseline as 2 days / 기준값을 2일로 다시 정함
  - [오답 · 함정: 사후 변경] 기준값을 사후에 바꾸면 신뢰가 무너집니다. 정답의 근거: 미달이면 정직 보고 + 정해 둔 대안입니다.
- **C.** Report honestly; apply fallback / 정직하게 보고하고 대안 적용 ✅
  - [정답] 목표에 못 미치면 미리 정한 기준과 대안 계획에 따라 결정하고, 측정값을 있는 그대로 보고합니다.
- **D.** Hide the result until it improves / 개선될 때까지 결과 숨김
  - [오답 · 함정: 은폐] 결과를 숨기면 사례의 신뢰가 무너집니다. 정답의 근거: 미달이면 정직 보고 + 정해 둔 대안입니다.

<details><summary>종합 해설</summary>

정답: C. 미달이면 정직 보고 + 정해 둔 대안입니다.  
  
왜 그런가요?  
사례를 쓸 때 미리 정한 기준과 대안 계획(되돌리기, 범위 축소, 다른 방법 시험)에 따라 결정하고, 측정값을 있는 그대로 정직하게 보고합니다.  
  
기억 팁: 못 빼도 체중계 숫자는 그대로.  
  
다시 볼 곳: 레슨 「신뢰할 수 있는 도입 사례 만들기」 5단계 '파일럿이 목표에 못 미쳤을 때'

</details>

### Q-D4-205 · 4.7 · Intermediate · 분석 · doc-verified

After a pilot misses its goal, a lead quietly rewrites the recorded baseline so the improvement looks larger. Why is this harmful?

> 파일럿이 목표에 못 미치자 담당자가 기록된 기준값을 몰래 고쳐 개선 폭이 커 보이게 했습니다. 왜 해롭습니까?

- **A.** It destroys the case's trust / 사례의 신뢰가 무너짐 ✅
  - [정답] 나중에 기준값을 바꾸는 것은 사례의 신뢰를 무너뜨립니다. 기준값은 사후에 바꾸지 않습니다.
- **B.** Baselines must be in hours / 기준값은 시간 단위여야 함
  - [오답 · 함정: 단위] 단위가 문제가 아닙니다. 정답의 근거: 기준값은 사후에 바꾸지 않습니다.
- **C.** It only changes the cost / 비용만 바뀔 뿐임
  - [오답 · 함정: 축소] 비용과 관계없는 신뢰 문제입니다. 정답의 근거: 기준값은 사후에 바꾸지 않습니다.
- **D.** It is fine if documented later / 나중에 기록하면 괜찮음
  - [오답 · 함정: 합리화] 사후 기준 변경은 기록해도 정당화되지 않습니다. 정답의 근거: 기준값은 사후에 바꾸지 않습니다.

<details><summary>종합 해설</summary>

정답: A. 기준값은 사후에 바꾸지 않습니다.  
  
왜 그런가요?  
결과를 숨기거나, 활동 수치로 성공을 주장하거나, 나중에 기준값을 바꾸는 것은 사례의 신뢰를 무너뜨립니다. 목표에 못 미치면 미리 정한 기준과 대안에 따라 결정하고, 기준값을 사후에 바꾸지 않습니다.  
  
기억 팁: 시작 몸무게를 고쳐 적지 않는다.  
  
다시 볼 곳: 레슨 「신뢰할 수 있는 도입 사례 만들기」 5단계 '파일럿이 목표에 못 미쳤을 때', 핵심 먼저: 3줄 요약

</details>

### Q-D4-206 · 4.7 · Intermediate · 적용 · doc-verified

Which line best fits the 'proposed change' element, naming an OpenUSD feature and the scope it applies to?

> OpenUSD 기능과 적용 범위를 밝히는 '제안 변경' 요소에 가장 알맞은 문장은 무엇입니까?

- **A.** Hire more modelers / 모델러 추가 채용
  - [오답 · 함정: 인력] 기능과 범위를 밝히지 않습니다. 정답의 근거: 제안 변경 = 기능 + 범위입니다.
- **B.** Buy faster workstations / 더 빠른 워크스테이션 구매
  - [오답 · 함정: 하드웨어] OpenUSD 기능 적용이 아닙니다. 정답의 근거: 제안 변경 = 기능 + 범위입니다.
- **C.** Team layers + referenced cells / 팀 레이어 + 레퍼런스 조립 ✅
  - [정답] 제안 변경은 어떤 OpenUSD 기능을 어떤 범위에 적용하는지 밝힙니다. 레슨 예시는 팀별 레이어 + 레퍼런스 기반 셀 조립입니다.
- **D.** Render nicer marketing images / 더 멋진 마케팅 이미지 렌더
  - [오답 · 함정: 홍보] 이미지는 변경 제안이 아닙니다. 정답의 근거: 제안 변경 = 기능 + 범위입니다.

<details><summary>종합 해설</summary>

정답: C. 제안 변경 = 기능 + 범위입니다.  
  
왜 그런가요?  
제안 변경: 어떤 OpenUSD 기능을 어떤 범위에 적용하는가(예: 팀별 레이어 + 레퍼런스 기반 셀 조립).  
  
기억 팁: 무엇을 어디에.  
  
다시 볼 곳: 레슨 「신뢰할 수 있는 도입 사례 만들기」 2단계 '제안 변경과 기대 결과'

</details>

### Q-D4-207 · 4.7 · Intermediate · 분석 · doc-verified

An adoption case says only, 'Collaboration will improve.' What does its expected-result element still need?

> 도입 사례에 '협업이 좋아질 것'이라고만 적혀 있습니다. 기대 결과 요소에 아직 무엇이 필요합니까?

- **A.** A vendor logo on every slide / 슬라이드마다 벤더 로고
  - [오답 · 함정: 홍보] 로고는 측정과 무관합니다. 정답의 근거: 기대 결과에는 지표와 측정법이 필요합니다.
- **B.** A bigger render budget / 더 큰 렌더 예산
  - [오답 · 함정: 예산] 예산은 기대 결과가 아닙니다. 정답의 근거: 기대 결과에는 지표와 측정법이 필요합니다.
- **C.** A list of attendees / 참석자 명단
  - [오답 · 함정: 무관] 참석자는 결과 지표가 아닙니다. 정답의 근거: 기대 결과에는 지표와 측정법이 필요합니다.
- **D.** A metric and a way to measure / 지표와 측정 방법 ✅
  - [정답] 기대 결과는 어떤 지표가 얼마나 좋아질지, 어떻게 측정할지를 밝혀야 합니다.

<details><summary>종합 해설</summary>

정답: D. 기대 결과에는 지표와 측정법이 필요합니다.  
  
왜 그런가요?  
기대 결과: 어떤 지표가 얼마나 좋아질 것인가, 어떻게 측정할 것인가. '협업 개선'만으로는 측정할 수 없습니다.  
  
기억 팁: 얼마나, 어떻게 잴지.  
  
다시 볼 곳: 레슨 「신뢰할 수 있는 도입 사례 만들기」 2단계 '제안 변경과 기대 결과'

</details>

### Q-D4-208 · 4.7 · Intermediate · 적용 · doc-verified

A pilot moves one assembly line to USD-based cell layouts. Which fallback plan is sound?

> 파일럿에서 조립 라인 하나를 USD 기반 셀 레이아웃으로 옮깁니다. 타당한 대안 계획은 무엇입니까?

- **A.** Revert the line or narrow scope / 해당 라인 되돌리기 또는 축소 ✅
  - [정답] 대안은 기준을 충족하지 못하면 어떻게 되돌리거나 축소하는지를 정합니다. 대안 = 되돌리기 또는 축소입니다.
- **B.** No plan; the pilot can't fail / 계획 없음, 실패할 리 없음
  - [오답 · 함정: 생략] 실패 시 대안을 생략하는 실수입니다. 정답의 근거: 대안 = 되돌리기 또는 축소입니다.
- **C.** Move all lines at once anyway / 어쨌든 전 라인 일괄 전환
  - [오답 · 함정: 확대] 미달인데 범위를 넓히는 것입니다. 정답의 근거: 대안 = 되돌리기 또는 축소입니다.
- **D.** Lower the target afterward / 나중에 목표를 낮춤
  - [오답 · 함정: 사후 변경] 기준을 사후에 바꾸면 신뢰가 무너집니다. 정답의 근거: 대안 = 되돌리기 또는 축소입니다.

<details><summary>종합 해설</summary>

정답: A. 대안 = 되돌리기 또는 축소입니다.  
  
왜 그런가요?  
대안(fallback): 기준을 충족하지 못하면 어떻게 되돌리거나 축소하는가. 라인을 원래 방식으로 되돌리거나 범위를 줄이는 계획이 타당합니다.  
  
기억 팁: 안 되면 돌아갈 길.  
  
다시 볼 곳: 레슨 「신뢰할 수 있는 도입 사례 만들기」 3단계 '비용, 수용 증거, 대안'

</details>

### Q-D4-209 · 4.7 · Intermediate · 분석 · doc-verified

Proposal A has all six elements with a 3-day baseline. Proposal B has a 40-slide render reel and '200 staff trained.' Which is more credible?

> 제안 A는 기준값 3일과 여섯 요소를 모두 갖췄습니다. 제안 B는 렌더 슬라이드 40장과 '200명 교육 이수'를 내세웁니다. 어느 쪽이 더 믿을 만합니까?

- **A.** Equal; both show effort / 같음, 둘 다 노력을 보임
  - [오답 · 함정: 노력] 노력이 아니라 결과로 판단합니다. 정답의 근거: 여섯 요소 + 결과 측정이 신뢰를 만듭니다.
- **B.** B; it has more slides / B, 슬라이드가 많음
  - [오답 · 함정: 양] 슬라이드 수는 증거가 아닙니다. 정답의 근거: 여섯 요소 + 결과 측정이 신뢰를 만듭니다.
- **C.** B; training proves value / B, 교육이 가치를 증명
  - [오답 · 함정: 활동 수치] 교육 이수 인원은 활동 수치입니다. 정답의 근거: 여섯 요소 + 결과 측정이 신뢰를 만듭니다.
- **D.** A; it measures outcomes / A, 결과를 측정함 ✅
  - [정답] A는 여섯 요소와 측정된 기준값을 갖춰 결과를 판단할 수 있습니다. 여섯 요소 + 결과 측정이 신뢰를 만듭니다.

<details><summary>종합 해설</summary>

정답: D. 여섯 요소 + 결과 측정이 신뢰를 만듭니다.  
  
왜 그런가요?  
도입 사례 = 현재 문제(기준값), 제안 변경, 기대 결과, 비용, 수용 증거, 대안의 여섯 요소입니다. 렌더 이미지나 활동 수치가 아니라 핸드오프 시간, 재작업 건수 같은 결과를 측정합니다.  
  
기억 팁: 슬라이드 수보다 체중계.  
  
다시 볼 곳: 레슨 「신뢰할 수 있는 도입 사례 만들기」 핵심 먼저: 3줄 요약

</details>

### Q-D4-210 · 4.7 · Intermediate · 적용 · doc-verified

A team plans to show how much handoff time improved after moving to OpenUSD layers. When must they measure the baseline?

> OpenUSD 레이어로 바꾼 뒤 핸드오프 시간이 얼마나 줄었는지 보여 주려 합니다. 기준값은 언제 측정해야 합니까?

- **A.** Before the change starts / 변경을 시작하기 전 ✅
  - [정답] baseline은 변경 전에 측정한 기준값입니다. 변경 후에 재면 비교 기준이 없습니다.
- **B.** After the pilot ends / 파일럿이 끝난 뒤
  - [오답 · 함정: 사후 측정] 변경 후에는 이전 수준을 잴 수 없습니다. 정답의 근거: 기준값은 변경 전에 잽니다.
- **C.** Only if results are good / 결과가 좋을 때만
  - [오답 · 함정: 선택 보고] 결과에 따라 재는 값이 아닙니다. 정답의 근거: 기준값은 변경 전에 잽니다.
- **D.** Whenever the vendor asks / 벤더가 요청할 때마다
  - [오답 · 함정: 외부 기준] 시점이 정해져 있어야 합니다. 정답의 근거: 기준값은 변경 전에 잽니다.

<details><summary>종합 해설</summary>

정답: A. 기준값은 변경 전에 잽니다.  
  
왜 그런가요?  
baseline = 변경 전에 측정한 기준값. 현재 문제 요소에서 기준값(baseline)을 측정해 제시합니다.  
  
기억 팁: 다이어트 전 체중계.  
  
다시 볼 곳: 레슨 「신뢰할 수 있는 도입 사례 만들기」 1단계 '현재 문제와 기준값', 시험 영어

</details>

### Q-D4-211 · 4.7 · Advanced · 분석 · doc-verified

A case reads: 'Layout updates take 3 days (measured). We will use team layers and referenced cells, aiming for 1 day or less per change ticket. Cost: converter and training. If the pilot line reaches 1 day or less, it succeeds.' What is missing?

> 사례 내용: '레이아웃 반영 3일(측정). 팀 레이어와 레퍼런스 셀을 적용해 변경 건당 1일 이하 목표. 비용: 변환기, 교육. 파일럿 라인이 1일 이하면 성공.' 무엇이 빠졌습니까?

- **A.** A measured baseline / 측정된 기준값
  - [오답 · 함정: 기준값] 3일(측정)이 기준값입니다. 정답의 근거: 여섯 요소 중 대안이 없습니다.
- **B.** A fallback plan / 대안 계획 ✅
  - [정답] 기준값·제안 변경·기대 결과·비용·수용 증거는 있지만, 미달 시 되돌리거나 축소할 대안이 없습니다.
- **C.** An expected result / 기대 결과
  - [오답 · 함정: 결과] 1일 이하 목표가 기대 결과입니다. 정답의 근거: 여섯 요소 중 대안이 없습니다.
- **D.** A cost estimate / 비용 추정
  - [오답 · 함정: 비용] 변환기와 교육이 비용입니다. 정답의 근거: 여섯 요소 중 대안이 없습니다.

<details><summary>종합 해설</summary>

정답: B. 여섯 요소 중 대안이 없습니다.  
  
왜 그런가요?  
도입 사례 = 현재 문제(기준값), 제안 변경, 기대 결과, 비용, 수용 증거, 대안의 여섯 요소입니다. 대안(fallback): 기준을 충족하지 못하면 어떻게 되돌리거나 축소하는가.  
  
기억 팁: 여섯 칸을 하나씩 짚는다.  
  
다시 볼 곳: 레슨 「신뢰할 수 있는 도입 사례 만들기」 3단계 '비용, 수용 증거, 대안', 핵심 먼저: 3줄 요약

</details>

### Q-D4-212 · 4.7 · Advanced · 분석 · doc-verified

Pilot result: handoff fell from 3 days to 1.5, versus a 1-day target. The predefined fallback is to narrow scope to the cell team that met the target. Which response follows the lesson?

> 파일럿 결과 핸드오프가 3일에서 1.5일로 줄었고 목표는 1일이었습니다. 미리 정한 대안은 목표를 달성한 셀 팀으로 범위를 줄이는 것입니다. 레슨에 맞는 대응은 무엇입니까?

- **A.** Narrow scope as planned, report 1.5 / 계획대로 축소·정직 보고 ✅
  - [정답] 미리 정한 기준과 대안 계획에 따라 범위를 줄이고, 1.5일이라는 측정값을 그대로 보고합니다.
- **B.** Declare success by files converted / 변환 파일 수로 성공 선언
  - [오답 · 함정: 활동 수치] 활동 수치로 성공을 주장하면 신뢰가 무너집니다. 정답의 근거: 정해 둔 대안 + 정직한 보고입니다.
- **C.** Change the baseline to 2 days / 기준값을 2일로 수정
  - [오답 · 함정: 사후 변경] 기준값을 사후에 바꾸면 안 됩니다. 정답의 근거: 정해 둔 대안 + 정직한 보고입니다.
- **D.** Drop the metric, show renders / 지표 빼고 렌더만 제시
  - [오답 · 함정: 은폐] 결과를 숨기고 이미지로 대신하는 것입니다. 정답의 근거: 정해 둔 대안 + 정직한 보고입니다.

<details><summary>종합 해설</summary>

정답: A. 정해 둔 대안 + 정직한 보고입니다.  
  
왜 그런가요?  
사례를 쓸 때 미리 정한 기준과 대안 계획(되돌리기, 범위 축소, 다른 방법 시험)에 따라 결정하고, 측정값을 있는 그대로 정직하게 보고합니다. 결과를 숨기거나, 활동 수치로 성공을 주장하거나, 나중에 기준값을 바꾸는 것은 사례의 신뢰를 무너뜨립니다.  
  
기억 팁: 계획대로, 숫자는 그대로.  
  
다시 볼 곳: 레슨 「신뢰할 수 있는 도입 사례 만들기」 5단계 '파일럿이 목표에 못 미쳤을 때'

</details>

### Q-D4-213 · 4.7 · Advanced · 분석 · doc-verified

A director asks why '95% of staff completed USD training' cannot serve as acceptance evidence for a goal of reducing rework. What is the best answer?

> 임원이 재작업 감소가 목표인데 왜 '직원 95% USD 교육 이수'를 수용 증거로 쓸 수 없는지 묻습니다. 가장 좋은 답은 무엇입니까?

- **A.** Rework can't be measured at all / 재작업은 아예 측정 불가
  - [오답 · 함정: 측정 포기] 재작업 건수는 측정할 결과입니다. 정답의 근거: 교육 인원은 활동, 재작업 건수가 결과입니다.
- **B.** Training must reach 100% first / 교육이 먼저 100%여야 함
  - [오답 · 함정: 비율] 비율을 높여도 활동 수치입니다. 정답의 근거: 교육 인원은 활동, 재작업 건수가 결과입니다.
- **C.** Activity isn't reduced rework / 활동 ≠ 재작업 감소 ✅
  - [정답] 교육 이수 인원은 활동 수치이며, 목표로 한 재작업이 줄었다는 증거가 아닙니다.
- **D.** Evidence must be a render image / 증거는 렌더 이미지여야 함
  - [오답 · 함정: 이미지] 이미지는 증거가 아닙니다. 정답의 근거: 교육 인원은 활동, 재작업 건수가 결과입니다.

<details><summary>종합 해설</summary>

정답: C. 교육 인원은 활동, 재작업 건수가 결과입니다.  
  
왜 그런가요?  
'변환된 파일 수', '교육 이수 인원' 같은 활동 수치도 목표로 한 지연이 줄었다는 증거가 아닙니다. 렌더 이미지나 활동 수치가 아니라 핸드오프 시간, 재작업 건수 같은 결과를 측정합니다.  
  
기억 팁: 출석부가 아니라 성적표.  
  
다시 볼 곳: 레슨 「신뢰할 수 있는 도입 사례 만들기」 4단계 '이미지와 활동 수치는 증거가 아니다', 핵심 먼저: 3줄 요약

</details>

### Q-D4-214 · 4.7 · Advanced · 분석 · doc-verified

From a pilot report aimed at fewer rework cycles, which figure qualifies as outcome evidence?

> 재작업 감소를 목표로 한 파일럿 보고서에서 결과 증거로 인정되는 수치는 무엇입니까?

- **A.** 300 files converted to USD / USD 파일 300개 변환
  - [오답 · 함정: 활동] 변환 파일 수는 활동 수치입니다. 정답의 근거: 목표와 직결된 결과만 증거입니다.
- **B.** Avoidable rework fell 12→4 / 회피 가능 재작업 감소 ✅
  - [정답] 회피 가능한 재작업 건수의 감소는 목표와 직결된 결과 지표입니다. 목표와 직결된 결과만 증거입니다.
- **C.** 40 staff finished training / 교육 이수 40명
  - [오답 · 함정: 활동] 교육 이수 인원은 활동 수치입니다. 정답의 근거: 목표와 직결된 결과만 증거입니다.
- **D.** A new render of the cell / 셀의 새 렌더 이미지
  - [오답 · 함정: 이미지] 렌더 이미지는 증거가 아닙니다. 정답의 근거: 목표와 직결된 결과만 증거입니다.

<details><summary>종합 해설</summary>

정답: B. 목표와 직결된 결과만 증거입니다.  
  
왜 그런가요?  
멋진 렌더 이미지 한 장은 사례가 아닙니다. 핸드오프 시간, 회피 가능한 재작업 건수처럼 '결과'를 측정해야 합니다.  
  
기억 팁: 줄이려던 숫자가 줄었나.  
  
다시 볼 곳: 레슨 「신뢰할 수 있는 도입 사례 만들기」 4단계 '이미지와 활동 수치는 증거가 아니다'

</details>

### Q-D4-215 · 4.8 · Beginner · 기억 · doc-verified

A new hire believes NVIDIA invented USD. Where did USD actually originate?

> 신입 직원이 USD를 NVIDIA가 발명했다고 믿고 있습니다. USD는 실제로 어디서 시작되었습니까?

- **A.** Apple
  - [오답 · 함정: 회원사 혼동] Apple은 AOUSD 창립 회원일 뿐입니다. 정답의 근거: USD의 출발은 Pixar입니다.
- **B.** NVIDIA
  - [오답 · 함정: 흔한 오해] NVIDIA는 AOUSD 창립 회원이지만 USD를 처음 만들지 않았습니다.
- **C.** Pixar ✅
  - [정답] USD는 Pixar가 영화 제작 파이프라인을 위해 만들었습니다. USD의 출발은 Pixar입니다.
- **D.** Autodesk
  - [오답 · 함정: 회원사 혼동] Autodesk도 AOUSD 창립 회원일 뿐입니다.

<details><summary>종합 해설</summary>

정답: C. USD의 출발은 Pixar입니다.  
  
왜 그런가요?  
USD는 Pixar가 영화 제작용으로 만들어 2016년에 오픈소스로 공개했습니다. NVIDIA나 Apple이 만든 독점 포맷이 아닙니다.  
  
기억 팁: 영화 스튜디오에서 왔다.  
  
다시 볼 곳: 레슨 「AOUSD와 OpenUSD 커뮤니티」 핵심 먼저: 3줄 요약

</details>

### Q-D4-216 · 4.8 · Beginner · 기억 · doc-verified

A timeline slide for trainees must mark when Pixar released USD as open source. Which year goes there?

> 교육생용 연표 슬라이드에 Pixar가 USD를 오픈소스로 공개한 해를 표시해야 합니다. 어느 해입니까?

- **A.** 2020 / 2020년
  - [오답 · 함정: 근거 없음] 레슨이 제시한 공개 연도가 아닙니다. 정답의 근거: 오픈소스 공개는 2016년입니다.
- **B.** 2023 / 2023년
  - [오답 · 함정: AOUSD 혼동] 2023년은 AOUSD 설립 연도입니다. 정답의 근거: 오픈소스 공개는 2016년입니다.
- **C.** 2012 / 2012년
  - [오답 · 함정: 근거 없음] 레슨이 제시한 공개 연도가 아닙니다. 정답의 근거: 오픈소스 공개는 2016년입니다.
- **D.** 2016 / 2016년 ✅
  - [정답] USD는 2016년에 오픈소스로 공개되었습니다. 오픈소스 공개는 2016년입니다.

<details><summary>종합 해설</summary>

정답: D. 오픈소스 공개는 2016년입니다.  
  
왜 그런가요?  
USD는 Pixar에서 영화 제작 파이프라인을 위해 개발되었고 2016년에 오픈소스로 공개되었습니다. 2023년은 AOUSD 설립 연도이니 혼동하지 마세요.  
  
기억 팁: 2016 공개, 2023 연합.  
  
다시 볼 곳: 레슨 「AOUSD와 OpenUSD 커뮤니티」 핵심 먼저: 3줄 요약

</details>

### Q-D4-217 · 4.8 · Beginner · 기억 · doc-verified

A trainee asks in which year the Alliance for OpenUSD was formed. What is the correct answer?

> 교육생이 Alliance for OpenUSD가 몇 년에 결성되었는지 묻습니다. 정답은 무엇입니까?

- **A.** 2019 / 2019년
  - [오답 · 함정: 근거 없음] 레슨이 제시한 설립 연도가 아닙니다. 정답의 근거: AOUSD 설립은 2023년입니다.
- **B.** 2016 / 2016년
  - [오답 · 함정: 공개 연도 혼동] 2016년은 USD 오픈소스 공개 연도입니다.
- **C.** 2023 / 2023년 ✅
  - [정답] AOUSD는 2023년 Pixar, Adobe, Apple, Autodesk, NVIDIA가 설립했습니다.
- **D.** 2021 / 2021년
  - [오답 · 함정: 근거 없음] 레슨이 제시한 설립 연도가 아닙니다. 정답의 근거: AOUSD 설립은 2023년입니다.

<details><summary>종합 해설</summary>

정답: C. AOUSD 설립은 2023년입니다.  
  
왜 그런가요?  
AOUSD는 2023년 Pixar, Adobe, Apple, Autodesk, NVIDIA가 세운 단체로, OpenUSD 사양을 문서화하고 표준화합니다.  
  
기억 팁: 2016 공개, 2023 연합.  
  
다시 볼 곳: 레슨 「AOUSD와 OpenUSD 커뮤니티」 핵심 먼저: 3줄 요약

</details>

### Q-D4-218 · 4.8 · Beginner · 기억 · doc-verified

An onboarding quiz asks which group lists the founding members of AOUSD. Which is correct?

> 온보딩 퀴즈가 AOUSD 창립 회원을 바르게 나열한 것을 묻습니다. 무엇이 맞습니까?

- **A.** Linux Foundation staff only / 리눅스 재단 직원만
  - [오답 · 함정: 소속 혼동] 리눅스 재단 계열은 상위 조직일 뿐입니다. 정답의 근거: 창립 회원은 다섯 회사입니다.
- **B.** Pixar, Google, Meta, Sony, and Intel / Pixar, Google, Meta, Sony, Intel 등
  - [오답 · 함정: 구성 혼동] 레슨이 말하는 창립 회원 구성이 아닙니다. 정답의 근거: 창립 회원은 다섯 회사입니다.
- **C.** Only NVIDIA and Pixar / NVIDIA와 Pixar만
  - [오답 · 함정: 축소] 다섯 회사가 함께 세웠습니다. 정답의 근거: 창립 회원은 다섯 회사입니다.
- **D.** Pixar, Adobe, Apple, Autodesk, NVIDIA ✅
  - [정답] AOUSD는 Pixar, Adobe, Apple, Autodesk, NVIDIA가 세웠습니다.

<details><summary>종합 해설</summary>

정답: D. 창립 회원은 다섯 회사입니다.  
  
왜 그런가요?  
AOUSD는 2023년 Pixar, Adobe, Apple, Autodesk, NVIDIA가 세운 단체로, OpenUSD 사양을 문서화하고 표준화합니다.  
  
기억 팁: P·A·A·A·N 다섯.  
  
다시 볼 곳: 레슨 「AOUSD와 OpenUSD 커뮤니티」 핵심 먼저: 3줄 요약

</details>

### Q-D4-219 · 4.8 · Beginner · 기억 · doc-verified

A briefing note must state which organization AOUSD operates under. Which is correct?

> 브리핑 문서에 AOUSD가 어느 조직 산하에 있는지 적어야 합니다. 무엇이 맞습니까?

- **A.** Khronos Group consortium / Khronos Group 컨소시엄
  - [오답 · 함정: 다른 단체] 레슨이 말하는 상위 조직이 아닙니다. 정답의 근거: AOUSD는 JDF 산하입니다.
- **B.** Joint Development Foundation / JDF(리눅스 재단 계열) ✅
  - [정답] AOUSD는 리눅스 재단 계열의 Joint Development Foundation 산하에 있습니다.
- **C.** An ISO technical committee / ISO 기술 위원회
  - [오답 · 함정: 표준 기구 혼동] 레슨이 말하는 상위 조직이 아닙니다. 정답의 근거: AOUSD는 JDF 산하입니다.
- **D.** Pixar's internal R&D / Pixar 내부 연구 조직
  - [오답 · 함정: 출발 혼동] Pixar는 회원사이지 상위 조직이 아닙니다. 정답의 근거: AOUSD는 JDF 산하입니다.

<details><summary>종합 해설</summary>

정답: B. AOUSD는 JDF 산하입니다.  
  
왜 그런가요?  
AOUSD(Alliance for OpenUSD)는 2023년에 설립된 단체로, 리눅스 재단 계열의 Joint Development Foundation 산하에 있습니다.  
  
기억 팁: 리눅스 재단 가족.  
  
다시 볼 곳: 레슨 「AOUSD와 OpenUSD 커뮤니티」 2단계 'AOUSD'

</details>

### Q-D4-220 · 4.8 · Beginner · 이해 · doc-verified

A trainee summarizes what AOUSD actually does day to day. Which summary is accurate?

> 교육생이 AOUSD가 실제로 하는 일을 요약합니다. 정확한 요약은 무엇입니까?

- **A.** Document and standardize spec / 사양 문서화·표준화 ✅
  - [정답] AOUSD는 OpenUSD 사양을 문서화하고 표준화해 상호운용성을 높입니다.
- **B.** Certify each vendor's product / 각 벤더 제품 인증
  - [오답 · 함정: 인증 기관 오해] AOUSD는 제품 인증 기관이 아닙니다. 정답의 근거: AOUSD = 사양 문서화·표준화입니다.
- **C.** Sell OpenUSD licenses / OpenUSD 라이선스 판매
  - [오답 · 함정: 상업화 오해] OpenUSD는 오픈소스입니다. 정답의 근거: AOUSD = 사양 문서화·표준화입니다.
- **D.** Build one official viewer / 공식 뷰어 하나 개발
  - [오답 · 함정: 제품 오해] 목표는 사양 표준화입니다. 정답의 근거: AOUSD = 사양 문서화·표준화입니다.

<details><summary>종합 해설</summary>

정답: A. AOUSD = 사양 문서화·표준화입니다.  
  
왜 그런가요?  
OpenUSD의 사양(specification)을 문서화하고 표준화하여 여러 산업과 툴 간 상호운용성을 높이는 것이 목표입니다.  
  
기억 팁: 규격을 쓰는 곳.  
  
다시 볼 곳: 레슨 「AOUSD와 OpenUSD 커뮤니티」 2단계 'AOUSD'

</details>

### Q-D4-221 · 4.8 · Beginner · 이해 · doc-verified

In the USB analogy, what does checking a charger's own spec sheet correspond to?

> USB 비유에서 충전기 자체의 제품 사양을 확인하는 것은 무엇에 해당합니까?

- **A.** Trusting member status / 회원사 지위 신뢰
  - [오답 · 함정: 회원 신뢰] 회원사 제품이라고 모든 기능이 되지 않습니다. 정답의 근거: 제품 사양 확인 = 버전별 테스트입니다.
- **B.** Joining the standards body / 표준화 단체에 가입
  - [오답 · 함정: 회원 혼동] 가입이 기능을 보장하지 않습니다. 정답의 근거: 제품 사양 확인 = 버전별 테스트입니다.
- **C.** Reading the USB logo / USB 로고 확인
  - [오답 · 함정: 로고] 로고만으로 기능을 알 수 없습니다. 정답의 근거: 제품 사양 확인 = 버전별 테스트입니다.
- **D.** Testing each product version / 제품·버전별 테스트 ✅
  - [정답] 충전기 지원 여부를 제품 사양으로 확인하듯, 툴도 제품·버전별로 확인해야 합니다.

<details><summary>종합 해설</summary>

정답: D. 제품 사양 확인 = 버전별 테스트입니다.  
  
왜 그런가요?  
USB 규격을 만드는 단체가 있어도, 내가 산 충전기가 고속 충전을 지원하는지는 그 제품 사양을 봐야 압니다. 규격 단체 회원사 제품이라고 모든 기능이 되는 것은 아닙니다.  
  
기억 팁: 충전기 뒷면을 본다.  
  
다시 볼 곳: 레슨 「AOUSD와 OpenUSD 커뮤니티」 쉬운 비유: 표준 규격과 개별 제품

</details>

### Q-D4-222 · 4.8 · Beginner · 기억 · doc-verified

A trainee needs official API docs and toolset guides for OpenUSD. Which resource fits?

> 교육생에게 OpenUSD 공식 API 문서와 툴셋 참고 자료가 필요합니다. 어떤 자원이 알맞습니까?

- **A.** A vendor's sales deck / 벤더 영업 프레젠테이션
  - [오답 · 함정: 영업 자료] API 참고 문서가 아닙니다. 정답의 근거: 공식 문서는 openusd.org입니다.
- **B.** A random video comment / 출처 없는 영상 댓글 모음
  - [오답 · 함정: 비공식] 공식 참고 자료가 아닙니다. 정답의 근거: 공식 문서는 openusd.org입니다.
- **C.** openusd.org documentation / openusd.org 문서 ✅
  - [정답] openusd.org 공식 문서에 API, 스펙, 툴셋이 있습니다. 공식 문서는 openusd.org입니다.
- **D.** An unofficial social post / 비공식 SNS 게시물 캡처
  - [오답 · 함정: 비공식] 공식 참고 자료가 아닙니다. 정답의 근거: 공식 문서는 openusd.org입니다.

<details><summary>종합 해설</summary>

정답: C. 공식 문서는 openusd.org입니다.  
  
왜 그런가요?  
커뮤니티 자원으로 오픈소스 저장소와 openusd.org 공식 문서(API, 스펙, 툴셋), NVIDIA Learn OpenUSD 커리큘럼, 포럼과 커뮤니티 토론이 있습니다.  
  
기억 팁: API는 openusd.org.  
  
다시 볼 곳: 레슨 「AOUSD와 OpenUSD 커뮤니티」 3단계 '커뮤니티 자원'

</details>

### Q-D4-223 · 4.8 · Intermediate · 적용 · doc-verified

A vendor tells a robotics team, 'We are an AOUSD member, so our tool supports everything in your pipeline.' What should the team do?

> 벤더가 로봇 팀에 '우리는 AOUSD 회원이니 귀사 파이프라인의 모든 기능을 지원한다'고 말합니다. 팀은 어떻게 해야 합니까?

- **A.** Skip testing; trust membership / 테스트 생략, 회원사 신뢰
  - [오답 · 함정: 회원 신뢰] 회원 자격은 기능 보장이 아닙니다. 정답의 근거: 회원사여도 버전별 테스트가 필요합니다.
- **B.** Run version acceptance tests / 버전별 수용 테스트 실행 ✅
  - [정답] AOUSD 회원이라는 사실이 특정 제품 버전의 기능 지원을 보장하지 않으므로 수용 테스트가 필요합니다.
- **C.** Ask AOUSD to certify it / AOUSD에 인증 요청
  - [오답 · 함정: 인증 기관 오해] AOUSD는 제품 인증 기관이 아닙니다. 정답의 근거: 회원사여도 버전별 테스트가 필요합니다.
- **D.** Drop OpenUSD entirely / OpenUSD를 아예 포기
  - [오답 · 함정: 과잉 반응] 검증하면 될 일입니다. 정답의 근거: 회원사여도 버전별 테스트가 필요합니다.

<details><summary>종합 해설</summary>

정답: B. 회원사여도 버전별 테스트가 필요합니다.  
  
왜 그런가요?  
AOUSD 회원이라는 사실이 특정 제품 버전의 기능 지원을 보장하지는 않습니다. 제품·버전별 수용 테스트와 벤더 지원 계약은 여전히 필요합니다.  
  
기억 팁: 회원증보다 테스트 결과.  
  
다시 볼 곳: 레슨 「AOUSD와 OpenUSD 커뮤니티」 4단계 '회원사 = 기능 보장이 아니다', 핵심 먼저: 3줄 요약

</details>

### Q-D4-224 · 4.8 · Intermediate · 분석 · doc-verified

A plant upgrades its DCC tool to a new version. The team lead says AOUSD's standard means no integration checks are needed. Why is this wrong?

> 공장이 DCC 툴을 새 버전으로 올립니다. 팀장은 AOUSD 표준이 있으니 통합 확인이 필요 없다고 말합니다. 왜 틀렸습니까?

- **A.** AOUSD bans tool upgrades / AOUSD가 업그레이드 금지
  - [오답 · 함정: 규제 오해] AOUSD는 업그레이드를 막지 않습니다. 정답의 근거: 표준은 개별 통합 검증을 대신하지 않습니다.
- **B.** Standards don't replace tests / 표준은 통합 검증을 대신 못 함 ✅
  - [정답] 표준화는 장기적인 상호운용성의 기반이지, 개별 통합 검증을 대신하지 않습니다.
- **C.** USD files can't be versioned / USD 파일은 버전 관리 불가
  - [오답 · 함정: 사실 오류] 관계없는 주장입니다. 정답의 근거: 표준은 개별 통합 검증을 대신하지 않습니다.
- **D.** Only NVIDIA tools are standard / NVIDIA 툴만 표준임
  - [오답 · 함정: 독점 오해] USD는 독점 포맷이 아닙니다. 정답의 근거: 표준은 개별 통합 검증을 대신하지 않습니다.

<details><summary>종합 해설</summary>

정답: B. 표준은 개별 통합 검증을 대신하지 않습니다.  
  
왜 그런가요?  
표준화는 장기적인 상호운용성의 기반이지, 개별 통합 검증을 대신하지 않습니다. 새 버전마다 수용 테스트가 필요합니다.  
  
기억 팁: 규격이 있어도 꽂아 본다.  
  
다시 볼 곳: 레슨 「AOUSD와 OpenUSD 커뮤니티」 4단계 '회원사 = 기능 보장이 아니다'

</details>

### Q-D4-225 · 4.8 · Intermediate · 분석 · doc-verified

A procurement memo calls OpenUSD risky because it is 'an NVIDIA proprietary format.' What is the correction?

> 구매 검토 문서가 OpenUSD를 'NVIDIA 독점 포맷'이라서 위험하다고 적었습니다. 바른 정정은 무엇입니까?

- **A.** It's open source from Pixar / Pixar 출신 오픈소스임 ✅
  - [정답] USD는 Pixar가 만들어 2016년에 오픈소스로 공개했으며, 독점 포맷이 아닙니다.
- **B.** It's an Apple-only format / Apple 전용 포맷임
  - [오답 · 함정: 다른 독점 오해] Apple 전용도 아닙니다. 정답의 근거: USD는 Pixar의 오픈소스입니다.
- **C.** It requires an NVIDIA GPU / NVIDIA GPU가 필수임
  - [오답 · 함정: 하드웨어 오해] 포맷이 특정 GPU를 요구하지 않습니다. 정답의 근거: USD는 Pixar의 오픈소스입니다.
- **D.** It's owned by AOUSD members / AOUSD 회원사 소유임
  - [오답 · 함정: 소유 오해] AOUSD는 사양을 표준화할 뿐입니다. 정답의 근거: USD는 Pixar의 오픈소스입니다.

<details><summary>종합 해설</summary>

정답: A. USD는 Pixar의 오픈소스입니다.  
  
왜 그런가요?  
USD는 Pixar에서 영화 제작 파이프라인을 위해 개발되었고 2016년에 오픈소스로 공개되었습니다. NVIDIA나 Apple이 만든 독점 포맷이 아니므로 누구나 도입할 수 있습니다.  
  
기억 팁: 누구나 쓸 수 있는 공개 소스.  
  
다시 볼 곳: 레슨 「AOUSD와 OpenUSD 커뮤니티」 1단계 'USD의 출발'

</details>

### Q-D4-226 · 4.8 · Intermediate · 적용 · doc-verified

Besides checking AOUSD membership, what should a robotics firm secure before using a tool in production?

> AOUSD 회원 여부 확인 외에, 로봇 회사가 툴을 운영에 쓰기 전에 확보해야 할 것은 무엇입니까?

- **A.** AOUSD product certificate / AOUSD 제품 인증서
  - [오답 · 함정: 인증 기관 오해] AOUSD는 제품 인증서를 주지 않습니다. 정답의 근거: 운영에는 벤더 지원 계약이 필요합니다.
- **B.** Vendor support agreement / 벤더 지원 계약 ✅
  - [정답] 제품·버전별 수용 테스트와 벤더 지원 계약은 여전히 필요합니다. 운영에는 벤더 지원 계약이 필요합니다.
- **C.** A Pixar endorsement / Pixar 보증서
  - [오답 · 함정: 출발 혼동] Pixar가 개별 툴을 보증하지 않습니다. 정답의 근거: 운영에는 벤더 지원 계약이 필요합니다.
- **D.** A Linux Foundation badge / 리눅스 재단 배지
  - [오답 · 함정: 소속 혼동] 상위 조직 배지는 지원이 아닙니다. 정답의 근거: 운영에는 벤더 지원 계약이 필요합니다.

<details><summary>종합 해설</summary>

정답: B. 운영에는 벤더 지원 계약이 필요합니다.  
  
왜 그런가요?  
어떤 회사가 AOUSD 회원이라고 해서 모든 기능을 지원한다는 보장은 없습니다. 제품·버전별 수용 테스트와 벤더 지원 계약은 여전히 필요합니다.  
  
기억 팁: 보증서는 회사에서.  
  
다시 볼 곳: 레슨 「AOUSD와 OpenUSD 커뮤니티」 4단계 '회원사 = 기능 보장이 아니다', 시험 영어

</details>

### Q-D4-227 · 4.8 · Beginner · 이해 · doc-verified

AOUSD publishes a document that defines how OpenUSD should behave, independent of any one tool. In exam English, what is it called?

> AOUSD가 특정 툴과 상관없이 OpenUSD가 어떻게 동작해야 하는지 정의하는 문서를 발행합니다. 시험 영어로 무엇이라고 합니까?

- **A.** A render benchmark / 렌더 벤치마크
  - [오답 · 함정: 성능 혼동] 성능 측정 문서가 아닙니다. 정답의 근거: 표준 문서 = specification입니다.
- **B.** A vendor support plan / 벤더 지원 계획
  - [오답 · 함정: 지원 혼동] 벤더 지원은 제품 회사의 지원입니다. 정답의 근거: 표준 문서 = specification입니다.
- **C.** A product roadmap / 제품 로드맵
  - [오답 · 함정: 제품 혼동] 특정 제품 계획이 아닙니다. 정답의 근거: 표준 문서 = specification입니다.
- **D.** A specification / 사양 ✅
  - [정답] specification은 사양, 즉 표준 문서입니다. 표준 문서 = specification입니다.

<details><summary>종합 해설</summary>

정답: D. 표준 문서 = specification입니다.  
  
왜 그런가요?  
specification = 사양(표준 문서). AOUSD는 OpenUSD의 사양(specification)을 문서화하고 표준화합니다.  
  
기억 팁: spec은 규격서.  
  
다시 볼 곳: 레슨 「AOUSD와 OpenUSD 커뮤니티」 2단계 'AOUSD', 시험 영어

</details>

### Q-D4-228 · 4.8 · Beginner · 이해 · doc-verified

Over the long term, what does AOUSD standardization mainly offer a company using several tools?

> 여러 툴을 쓰는 회사에 AOUSD 표준화가 장기적으로 주는 주된 이점은 무엇입니까?

- **A.** Basis for interoperability / 상호운용성의 기반 ✅
  - [정답] 표준화는 장기적인 상호운용성의 기반입니다. 표준화 = 장기 상호운용성의 기반입니다.
- **B.** Guaranteed bug-free tools / 버그 없는 툴 보장
  - [오답 · 함정: 보장 오해] 표준이 제품 품질을 보장하지 않습니다. 정답의 근거: 표준화 = 장기 상호운용성의 기반입니다.
- **C.** Free vendor support / 무료 벤더 지원
  - [오답 · 함정: 지원 오해] 벤더 지원 계약은 따로 필요합니다. 정답의 근거: 표준화 = 장기 상호운용성의 기반입니다.
- **D.** Automatic certification / 자동 제품 인증
  - [오답 · 함정: 인증 오해] AOUSD는 제품 인증 기관이 아닙니다. 정답의 근거: 표준화 = 장기 상호운용성의 기반입니다.

<details><summary>종합 해설</summary>

정답: A. 표준화 = 장기 상호운용성의 기반입니다.  
  
왜 그런가요?  
표준화는 장기적인 상호운용성의 기반이지, 개별 통합 검증을 대신하지 않습니다.  
  
기억 팁: 길게 보면 서로 맞물린다.  
  
다시 볼 곳: 레슨 「AOUSD와 OpenUSD 커뮤니티」 4단계 '회원사 = 기능 보장이 아니다'

</details>

### Q-D4-229 · 4.8 · Intermediate · 적용 · doc-verified

A trainee wants a structured learning path rather than raw API pages. Which community resource fits best?

> 교육생이 API 페이지 대신 체계적인 학습 과정을 원합니다. 가장 알맞은 커뮤니티 자원은 무엇입니까?

- **A.** NVIDIA Learn OpenUSD / Learn OpenUSD 과정 ✅
  - [정답] NVIDIA Learn OpenUSD 커리큘럼은 체계적인 학습 과정을 제공합니다.
- **B.** The bug tracker only / 오픈소스 저장소의 버그 트래커만
  - [오답 · 함정: 용도 혼동] 버그 트래커는 학습 과정이 아닙니다. 정답의 근거: 학습 과정은 Learn OpenUSD입니다.
- **C.** A vendor price list / 벤더 제품 가격표 PDF
  - [오답 · 함정: 무관] 가격표는 학습 자원이 아닙니다. 정답의 근거: 학습 과정은 Learn OpenUSD입니다.
- **D.** AOUSD meeting minutes / AOUSD 정기 회의록 모음
  - [오답 · 함정: 용도 혼동] 회의록은 학습 과정이 아닙니다. 정답의 근거: 학습 과정은 Learn OpenUSD입니다.

<details><summary>종합 해설</summary>

정답: A. 학습 과정은 Learn OpenUSD입니다.  
  
왜 그런가요?  
커뮤니티 자원으로 오픈소스 저장소와 openusd.org 공식 문서(API, 스펙, 툴셋), NVIDIA Learn OpenUSD 커리큘럼, 포럼과 커뮤니티 토론이 있습니다.  
  
기억 팁: 배우려면 커리큘럼.  
  
다시 볼 곳: 레슨 「AOUSD와 OpenUSD 커뮤니티」 3단계 '커뮤니티 자원'

</details>

### Q-D4-230 · 4.8 · Beginner · 이해 · doc-verified

Why can any company adopt USD without buying a proprietary license from NVIDIA or Apple?

> 어떤 회사든 NVIDIA나 Apple의 독점 라이선스를 사지 않고 USD를 도입할 수 있는 이유는 무엇입니까?

- **A.** It is open source / 오픈소스이기 때문 ✅
  - [정답] USD는 2016년에 오픈소스로 공개되어 누구나 도입할 수 있습니다. 오픈소스라 누구나 씁니다.
- **B.** Apple pays the fees / Apple이 비용을 냄
  - [오답 · 함정: 사실 오류] 그런 사실은 없습니다. 정답의 근거: 오픈소스라 누구나 씁니다.
- **C.** NVIDIA waived a patent / NVIDIA가 특허 포기
  - [오답 · 함정: 출발 혼동] USD는 NVIDIA가 만든 포맷이 아닙니다. 정답의 근거: 오픈소스라 누구나 씁니다.
- **D.** AOUSD sells it cheaply / AOUSD가 싸게 판매
  - [오답 · 함정: 상업화 오해] AOUSD는 판매 단체가 아닙니다. 정답의 근거: 오픈소스라 누구나 씁니다.

<details><summary>종합 해설</summary>

정답: A. 오픈소스라 누구나 씁니다.  
  
왜 그런가요?  
NVIDIA나 Apple이 만든 독점 포맷이 아니므로 누구나 도입할 수 있습니다. open source = 소스 코드가 공개된.  
  
기억 팁: 공개 소스는 누구나.  
  
다시 볼 곳: 레슨 「AOUSD와 OpenUSD 커뮤니티」 1단계 'USD의 출발', 시험 영어

</details>

### Q-D4-231 · 4.8 · Advanced · 분석 · doc-verified

Statements for a tool review: (1) USD began at Pixar. (2) AOUSD membership guarantees feature support. (3) AOUSD documents the spec. (4) Acceptance tests are still needed. Which are correct?

> 툴 검토용 진술: (1) USD는 Pixar에서 시작했다. (2) AOUSD 회원이면 기능 지원이 보장된다. (3) AOUSD는 사양을 문서화한다. (4) 수용 테스트는 여전히 필요하다. 옳은 것은?

- **A.** 2 and 4 only / 2, 4만
  - [오답 · 함정: 혼합 오류] (2)는 틀리고 (1)·(3)도 맞습니다. 정답의 근거: 회원 = 보장만 틀렸습니다.
- **B.** 1, 2, and 3 / 1, 2, 3번
  - [오답 · 함정: 회원 보장 오해] (2)는 틀리고 (4)는 맞습니다. 정답의 근거: 회원 = 보장만 틀렸습니다.
- **C.** 1, 3, and 4 / 1, 3, 4번 ✅
  - [정답] (2)만 틀립니다. 회원 자격은 특정 제품 버전의 기능 지원을 보장하지 않습니다.
- **D.** All four / 네 개 모두
  - [오답 · 함정: 회원 보장 오해] (2)는 틀린 진술입니다. 정답의 근거: 회원 = 보장만 틀렸습니다.

<details><summary>종합 해설</summary>

정답: C. 회원 = 보장만 틀렸습니다.  
  
왜 그런가요?  
USD는 Pixar가 영화 제작용으로 만들어 2016년에 오픈소스로 공개했습니다. AOUSD는 OpenUSD 사양을 문서화하고 표준화합니다. AOUSD 회원이라는 사실이 특정 제품 버전의 기능 지원을 보장하지는 않습니다.  
  
기억 팁: 하나씩 참·거짓.  
  
다시 볼 곳: 레슨 「AOUSD와 OpenUSD 커뮤니티」 핵심 먼저: 3줄 요약

</details>

### Q-D4-232 · 4.8 · Advanced · 분석 · doc-verified

Vendor X (an AOUSD member) and vendor Y (not a member) both claim to support variant sets in your pipeline. What is the best evaluation approach?

> 벤더 X(AOUSD 회원)와 벤더 Y(비회원)가 모두 귀사 파이프라인의 배리언트 세트를 지원한다고 주장합니다. 가장 좋은 평가 방법은 무엇입니까?

- **A.** Pick X; membership is enough / X 선택, 회원사면 그걸로 충분
  - [오답 · 함정: 회원 신뢰] 회원 자격은 기능 보장이 아닙니다. 정답의 근거: 회원 여부보다 직접 테스트입니다.
- **B.** Test both on your own assets / 둘 다 자사 에셋으로 테스트 ✅
  - [정답] 회원 여부와 관계없이 제품·버전별 수용 테스트로 확인해야 합니다. 회원 여부보다 직접 테스트입니다.
- **C.** Reject Y; non-members can't / Y 탈락, 비회원은 불가
  - [오답 · 함정: 배제 오해] USD는 오픈소스라 누구나 구현합니다. 정답의 근거: 회원 여부보다 직접 테스트입니다.
- **D.** Ask AOUSD which is better / AOUSD에 우열을 문의
  - [오답 · 함정: 인증 기관 오해] AOUSD는 제품을 평가·인증하지 않습니다. 정답의 근거: 회원 여부보다 직접 테스트입니다.

<details><summary>종합 해설</summary>

정답: B. 회원 여부보다 직접 테스트입니다.  
  
왜 그런가요?  
AOUSD 회원이라는 사실이 특정 제품 버전의 기능 지원을 보장하지는 않습니다. 제품·버전별 수용 테스트와 벤더 지원 계약은 여전히 필요합니다.  
  
기억 팁: 둘 다 꽂아 본다.  
  
다시 볼 곳: 레슨 「AOUSD와 OpenUSD 커뮤니티」 4단계 '회원사 = 기능 보장이 아니다', 핵심 먼저: 3줄 요약

</details>

### Q-D4-233 · 4.8 · Advanced · 분석 · doc-verified

A training slide claims: 'USD was created by NVIDIA in 2023, and AOUSD certifies compatible products.' How many factual errors does it contain?

> 교육 슬라이드에 'USD는 2023년 NVIDIA가 만들었고, AOUSD가 호환 제품을 인증한다'고 적혀 있습니다. 사실 오류는 몇 개입니까?

- **A.** Three errors / 세 개 ✅
  - [정답] 만든 곳(Pixar), 시기(2016년 공개, 2023년은 AOUSD 설립), 역할(AOUSD는 사양 표준화)이 모두 틀렸습니다.
- **B.** Only one error / 한 개뿐
  - [오답 · 함정: 부분 점검] 제작 주체만 틀린 것이 아닙니다. 정답의 근거: 주체·연도·역할이 모두 틀렸습니다.
- **C.** Exactly two errors / 정확히 두 개
  - [오답 · 함정: 부분 점검] AOUSD 역할도 틀렸습니다. 정답의 근거: 주체·연도·역할이 모두 틀렸습니다.
- **D.** No errors at all / 오류 없음
  - [오답 · 함정: 전부 수용] 세 부분 모두 틀렸습니다. 정답의 근거: 주체·연도·역할이 모두 틀렸습니다.

<details><summary>종합 해설</summary>

정답: A. 주체·연도·역할이 모두 틀렸습니다.  
  
왜 그런가요?  
USD는 Pixar가 영화 제작용으로 만들어 2016년에 오픈소스로 공개했습니다. AOUSD는 2023년에 세운 단체로, OpenUSD 사양을 문서화하고 표준화합니다.  
  
기억 팁: 누가, 언제, 무엇을.  
  
다시 볼 곳: 레슨 「AOUSD와 OpenUSD 커뮤니티」 핵심 먼저: 3줄 요약

</details>

### Q-D4-234 · 4.8 · Advanced · 분석 · doc-verified

A manager's plan: 'Adopt OpenUSD because AOUSD standardization supports long-term interoperability; skip per-version tests since all tools follow the spec.' Which part is wrong?

> 관리자 계획: 'AOUSD 표준화가 장기 상호운용성을 뒷받침하니 OpenUSD를 도입하고, 모든 툴이 사양을 따르니 버전별 테스트는 생략한다.' 어느 부분이 틀렸습니까?

- **A.** Citing long-term interop / 장기 상호운용성 언급
  - [오답 · 함정: 맞는 부분] 이 부분은 레슨과 일치합니다. 정답의 근거: 테스트 생략이 틀렸습니다.
- **B.** Skipping per-version tests / 버전별 테스트 생략 부분 ✅
  - [정답] 표준화는 장기 상호운용성의 기반이지만 개별 통합 검증을 대신하지 않습니다.
- **C.** Choosing OpenUSD at all / OpenUSD 선택 자체
  - [오답 · 함정: 맞는 부분] 도입 결정 자체는 문제가 아닙니다. 정답의 근거: 테스트 생략이 틀렸습니다.
- **D.** Mentioning AOUSD's spec / AOUSD 사양 언급
  - [오답 · 함정: 맞는 부분] AOUSD는 실제로 사양을 표준화합니다. 정답의 근거: 테스트 생략이 틀렸습니다.

<details><summary>종합 해설</summary>

정답: B. 테스트 생략이 틀렸습니다.  
  
왜 그런가요?  
표준화는 장기적인 상호운용성의 기반이지, 개별 통합 검증을 대신하지 않습니다. 제품·버전별 수용 테스트와 벤더 지원 계약은 여전히 필요합니다.  
  
기억 팁: 규격은 기반, 검증은 따로.  
  
다시 볼 곳: 레슨 「AOUSD와 OpenUSD 커뮤니티」 4단계 '회원사 = 기능 보장이 아니다'

</details>

