# 연습 문제 확장분(700) 미리보기 (54문항)

> 자동 생성 문서입니다(`build_practice_700.py`). 직접 수정하지 마세요.

> 모든 문항은 공식 스터디 가이드의 과제를 바탕으로 자체 제작한 예상문제입니다. 실제 시험에 나온 문항을 옮기거나 NVIDIA가 제공한 문항이 아닙니다.

## D1 (54문항)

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
- **C.** The string kept /Kit/... and was not remapped / 문자열이 옛 경로로 남았다 ✅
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

### Q-D1-119 · 1.2 · Intermediate · 이해 · doc-verified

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

A gripper must store its maximum payload in kilograms for a custom tool. Which declaration fits best?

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
- **D.** Only scenes containing /Brand/Looks/Logo find it / 그 경로가 있는 씬만 로고를 찾는다 ✅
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

## D2 (0문항)

## D3 (0문항)

## D4 (0문항)

