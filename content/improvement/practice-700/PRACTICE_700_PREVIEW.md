# 연습 문제 확장분(700) 미리보기 (27문항)

> 자동 생성 문서입니다(`build_practice_700.py`). 직접 수정하지 마세요.

> 모든 문항은 공식 스터디 가이드의 과제를 바탕으로 자체 제작한 예상문제입니다. 실제 시험에 나온 문항을 옮기거나 NVIDIA가 제공한 문항이 아닙니다.

## D1 (27문항)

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

### Q-D1-091 · 1.1 · Intermediate · 이해 · doc-verified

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

### Q-D1-102 · 1.1 · Intermediate · 이해 · doc-verified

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

## D2 (0문항)

## D3 (0문항)

## D4 (0문항)

