# S급로봇연구소 아카데미 — Associate 사용자 중심 2차 검수 보고서

- **작성자**: Antigravity (QA Engineer, S급로봇연구소)
- **검수 일자**: 2026-12-11 (KST)
- **검수 대상**:
  - 브랜치 / PR: `origin/fix/associate-usability` (**PR `#14`**)
  - **실제 검수 커밋 SHA**: **`c5e5cf18721f80bb853dc5e9883639cb402f6b77`**
  - 이전 1차 재검수 커밋: `3c398a3181f7c765313620a573e090f7cdcb59db` (`qa/USABILITY_REAUDIT_REPORT.md`)
  - Service Worker: **`sss-academy-v12`** (21개 자산 사전 캐싱)
- **검수 환경**: 원본 앱 소스 무수정, `git archive` 읽기 전용 로컬 서버 + Headless Chrome CDP 실브라우저 **5개 뷰포트(`320`, `375`, `390`, `430`, `1280px`)** 자동화·좌표 실측·10종 스크린샷 육안 검수 (브라우저 콘솔/런타임 에러 **0건**)
- **판정 원칙**: 자동 테스트 통과를 사용자 만족으로 간주하지 않으며, 실제 Android/iOS 단말 미검증은 `NOT_VERIFIED`로 구분하고, 실제 교육생 베타 테스트 전 완성도 최종 승인을 부여하지 않음.

---

## 1. 종합 판정 (Executive Summary)

> - **신규 기능 11개 항목 구현 평가**: **✅ 실질적 사용성 크게 향상 (9건 PASS · 2건 경미 UX/시각 결함 발견: `USA-008`, `USA-009`)**
> - **PR `#14` 병합 전 수정 권고**: **⚠️ 조건부 보류 (Conditional Hold — 신규 시각 결함 `USA-008` 상단 `설정` 버튼 세로 깨짐 및 `USA-009` 100% 만점 결과 빈 화면 2건은 수정 분량이 매우 작고 전 화면에 노출되므로 병합 전 보완 권장)**
> - **완성도 최종 승인**: **❌ 승인 보류 (HOLD — 실제 Android/iOS 단말 검증 및 베타 교육생 테스트 완료 전 최종 승인 불가)**

| 구분 | 요약 |
|---|---|
| **신규 필수 검수 11개 항목** | **PASS 9** (1·2·4·5·6·7·8·9·11번) · **부분 충족 2** (3번 `USA-008`, 10번 `USA-009`) |
| **기존 `USA-001`~`USA-007` 추적** | **완전 해결 1** (`USA-007`) · **부분 해결 2** (`USA-002`→Medium 하향, `USA-005`→Low 하향) · **미해결 유지 4** (`USA-001` High, `USA-003`·`004`·`006` Medium) |
| **2차 신규 발견 결함** | **`USA-008` [Medium]** 상단 `설정` 버튼 `설/정` 세로 깨짐 · **`USA-009` [Medium]** 결과 100% 만점 시 빈 영역 · **`USA-010` [Low]** 하이라이트 개별 삭제 미지원 및 연습 비활성 선택지 대비 약화 |
| **5개 뷰포트 가로 오버플로우** | `320`·`375`·`390`·`430`·`1280px` × 7개 화면 전수 **0건** |
| **실기기 미검증 (`NOT_VERIFIED`)** | Android/iOS 물리 단말 설치·뒤로가기 종료·터치 텍스트 하이라이트 선택·`v9→v12` 실업데이트·오프라인 |

---

## 2. 신규 필수 검수 11개 항목 상세 결과 (`c5e5cf1`)

| # | 신규 필수 검수 항목 | 검증 방법 | 결과 | 실측 근거 (`c5e5cf1`) |
|---:|---|---|---|---|
| **1** | **모의고사 A/B/C 각 55문항 및 중복 여부** | CDP 전수 추출 | **PASS** | A·B·C 모두 정확히 **55문항**, 세트 내 중복 **0건**, 영역 배분 모두 **`D1:15 / D2:14 / D3:13 / D4:13`**, 난이도 A·B `16/27/12`·C `17/27/11`, `60:00` 타이머 정상. **세트 간 교차 중복 `A∩B=0`, `B∩C=0`, `A∩C=0` (총 165개 완전 비중복 문항)** |
| **2** | **기존 무작위 모의고사 회귀 검사** | CDP 5회 샘플링 | **PASS** | 5회 연속 실행 모두 **55문항 비중복**, 매회 영역 배분 **`D1:15 / D2:14 / D3:13 / D4:13`** 정확 유지 |
| **3** | **설정 버튼의 시각적 구분 및 눌림 효과** | CDP 스타일 + 육안 검수 | **FAIL (`USA-008` Medium)** | 녹색 테두리(`#47765b`)·배경(`#25382e`)·`:active { transform: scale(.96) }` CSS 규칙은 구현됨. **그러나 모바일(`390px`)·데스크톱(`1280px`) 모두에서 버튼 폭이 `50px`로 좁혀져 텍스트가 `설` / `정` 2줄로 세로 깨짐 + 슬라이더 아이콘이 ~8px 점처럼 극소화됨** ([v2-390-01-settings-and-lang.png](./screenshots/usability-v2/v2-390-01-settings-and-lang.png)) |
| **4** | **한국어·영어·한영 언어 선택 상태 및 저장** | CDP 전환 + 리로드 | **PASS** | 3종 세그먼트(`✓ 한국어` / `✓ 한영 병행` / `✓ English`) 활성 민트 배경(`rgb(147, 228, 173)`), `aria-pressed="true"`, 상태 문구(`저장됨 · 한국어`), 토스트 표시. 리로드 후 `sss-academy-v1.questionLanguage` 유지 및 레슨 제목·퀴즈 지문 실시간 언어 반영 확인 |
| **5** | **용어 암기 뜻 확인 전후 버튼 좌표 비교** | CDP `getBoundingClientRect` | **PASS** | `390×844` 최장 용어(`Composition arc`): 뜻 확인 전(`뜻 확인 y=670`, `이전/다음 y=718`, 카드 높이 `340px`) == 뜻 확인 후(`뜻 숨기기 y=670`, `이전/다음 y=718`, 카드 높이 `340px`). **`deltaY = 0px`** ([전](./screenshots/usability-v2/v2-390-03-flashcard-before.png) / [후](./screenshots/usability-v2/v2-390-03b-flashcard-after.png)) |
| **6** | **길이가 서로 다른 용어에서 버튼 위치 비교** | CDP 112개 전수 × 5뷰포트 | **PASS** | 최단(`Baseline`)~최장(`Composition arc`) **전체 112개 용어 × 뜻 숨김/표시(224상태)** 측정 결과 **`allCardsMinY = 670`, `allCardsMaxY = 670`, `maxDeltaY = 0px`**. `320`·`375`·`390`·`430`·`1280px` 전 5개 뷰포트에서도 **`flashBtnMaxDeltaY = 0px`** |
| **7** | **전체 용어 목록·검색·암기 카드 연결** | CDP 실브라우저 | **PASS** | 전체 `112 / 112개` 목록 로드, 한국어 검색(`오피니언` → 15건), 영어 검색(`Stage` → 1건), 무결과 안내(`검색 결과가 없습니다.`). 검색 결과 클릭 시 정확히 해당 `Stage` 암기 카드로 이동 확인 |
| **8** | **텍스트 선택 및 하이라이트 저장·삭제·재실행·백업** | CDP Range + 리로드 + 백업 | **PASS** *(터치 선택 `NOT_VERIFIED`, `USA-010` Low)* | `#highlightText` 텍스트 선택 → `선택한 문장 강조` 활성화 → 노란 `<mark>` 저장, 겹침 선택 시 토스트 차단(`이미 강조된 부분과 겹칩니다.`), 리로드 후 `<mark>` 보존, `cleanState()` JSON 백업 포함 및 복원 시 `<mark>` 복구, `이 레슨 강조 지우기` 삭제 정상. *(단, 개별 강조 1건만 삭제하는 기능 부재 및 실기기 터치 선택 미검증)* |
| **9** | **연습 문제 즉시 채점 및 상세 해설** | CDP `lessonPractice` | **PASS** | 오답 선택 즉시 빨강(`.incorrect-option`)·정답 초록(`.correct-option`) 표시, 재선택 잠금(`canStillChangeAnswer: false`), 전체 해설 및 4개 선택지별 한국어 해설 즉시 노출 확인 ([v2-390-06-practice-instant-feedback.png](./screenshots/usability-v2/v2-390-06-practice-instant-feedback.png)) |
| **10** | **결과 화면 오답 필터와 정답 문항 접기** | CDP 혼합 + 100% 만점 | **부분 충족 (`USA-009` Medium)** | 혼합(7/8) 결과: 기본 `오답·미응답만` 활성(오답 1건 노출·정답 7건 숨김), 화면 높이 **`11,121px → 1,208px`**(`전체 보기` 전환 시에도 정답 문항 모두 접힘 `2,175px`)로 대폭 개선.<br>**[결함 `USA-009`]**: (1) **100% 만점(8/8) 시 기본 탭이 `오답·미응답만` 그대로라 아래가 빈 공백(`visibleDetails: 0`, 안내 문구 없음)**, (2) 오답 문항도 기본 접힘 상태(`wrongDetailsOpenDefault: 0`) |
| **11** | **실전 모의고사 제출 전 정답 미노출 확인** | CDP 고정 A + 무작위 | **PASS** | 모의고사 A 및 무작위 실전 모의고사 모두 선택지 선택 후 `.correct-option`/`.incorrect-option` **0건**, 해설 텍스트 노출 **`false`**, 정답/오답 문구 노출 **`false`** 확인 ([v2-390-08-timed-mock-no-leak.png](./screenshots/usability-v2/v2-390-08-timed-mock-no-leak.png)) |

---

## 3. 5개 뷰포트 반응형 및 버튼 좌표 실측 (`320`~`1280px`)

| 뷰포트 | `home` | `settings` | `bankMenu` | `studyPlan` | `flashcards` | `glossary` | `lesson` | 용어 버튼 최대 Y 변동 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| **`320×568`** | 0px | 0px | 0px | 0px | 0px | 0px | 0px | **0px** |
| **`375×667`** | 0px | 0px | 0px | 0px | 0px | 0px | 0px | **0px** |
| **`390×844`** | 0px | 0px | 0px | 0px | 0px | 0px | 0px | **0px** |
| **`430×932`** | 0px | 0px | 0px | 0px | 0px | 0px | 0px | **0px** |
| **`1280×800`** | 0px | 0px | 0px | 0px | 0px | 0px | 0px | **0px** |

---

## 4. 전체 결함 현황 (기존 `USA-001`~`007` 추적 + 2차 신규 `USA-008`~`010`)

| ID | 심각도 | 상태 (`c5e5cf1`) | 내용 및 권장 수정 |
|---|---|---|---|
| **`USA-001`** | **High** | **미해결 유지** | 단일 `'sub'` 히스토리로 2~3단계 화면(`로드맵→레슨`, `자료실→전략→레슨`)에서 브라우저 뒤로가기 시 직전 화면이 아닌 **홈으로 직행** (`usa001Landed: "오늘의 학습"`) |
| **`USA-002`** | **Medium** *(High→하향)* | **부분 해결 (미해결 잔존)** | 연습 즉시 채점 및 결과 오답 필터는 해결됨. **단, 모의고사 진행 상태(`bankRun`) 임시 저장 미구현(`usa002MockSaved: false`)으로 새로고침 시 55문항 유실 위험 유지** |
| **`USA-003`** | **Medium** | **미해결 유지** | `기간별 학습 전략` 레슨 클릭 후 복귀 여전히 `← 학습 목록`, `풀 문제` 비클릭, 잔여 `(35),` 및 내부 표기 `TASK 04` 잔존 |
| **`USA-004`** | **Medium** | **미해결 유지** | `DEFAULT_EXAM_DATE="2027-01-05"` 하드코딩 만료 위험(1/6 이후 `D+1`·`<input min>` 위반) 및 모바일 홈 날짜(`2027-01- / 05`)·버튼(`기 / 본 일정`) 줄바꿈 깨짐 |
| **`USA-005`** | **Low** *(Medium→하향)* | **부분 해결** | 홈 `<details>학습 관리</details>`에 `앱 설치 · QR` 진입 버튼 추가 확인(`usa005HomeManageInstall: true`). 단, `설정`에서 진입 시 상단 버튼이 여전히 `← 홈` |
| **`USA-006`** | **Medium (구조)** | **유지 (구조 한계)** | `localStorage` 단독 저장 구조의 기기 비동기화·iOS ITP 7일 정리·캐시 삭제 손실·공용 PC 미분리 한계 (향후 인증·서버 저장 설계 과제) |
| **`USA-007`** | **Low** | **✅ 해결 완료** | 한국어/한영 모드에서 레슨 H1이 한국어(`스테이지·레이어·프림·프로퍼티`)로, 영문 원제가 부제로 정상 전환됨 |
| **`USA-008`** | **Medium** | **신규 발견** | 상단 우측 `.settings-trigger`가 `white-space: nowrap; flex-shrink: 0` 및 고정 SVG 크기 누락으로 **모바일·데스크톱 전 화면에서 `설`/`정` 2줄 세로 깨짐 + 아이콘 ~8px 극소화** 발생 → `white-space:nowrap;flex-shrink:0` 및 `.settings-trigger svg{width:18px;height:18px;flex-shrink:0}` 추가 필수 |
| **`USA-009`** | **Medium** | **신규 발견** | 결과 화면에서 **100% 만점(오답 0건)일 때 기본 `오답·미응답만` 탭 아래가 안내 없이 완전히 비어 있음(`visibleDetails: 0`)** + 오답 1~3건일 때도 `<details>`가 기본 접힘 → 오답 0건 시 `"모든 문항을 맞혔습니다"` 안내 또는 `전체 보기` 자동 전환, 오답 문항은 기본 펼침(`open`) 권장 |
| **`USA-010`** | **Low** | **신규 발견** | (1) 하이라이트가 레슨 전체 일괄 삭제(`이 레슨 강조 지우기`)만 지원하고 개별 `<mark>` 삭제 불가, (2) 연습 문제 즉시 채점 후 비활성화된 선택지(`disabled`) 글자 색상이 약간 흐려 명암비 미세 저하 |

---

## 5. 실기기 미검증 항목 (`NOT_VERIFIED`)

1. **Android Chrome / iOS Safari 실기기 PWA 설치·스탠드얼론 실행·하드웨어/제스처 뒤로가기 종료**
2. **실기기 모바일 터치 롱프레스 텍스트 선택 및 `선택한 문장 강조` 버튼 클릭 시 선택 영역 유지 여부** (iOS Safari/Android Chrome 네이티브 복사 팝업과 버튼 간섭 실측 필요)
3. **기존 운영 `v9` → `v12` 실기기 업데이트 전환 및 오프라인 실행**
4. **실제 교육생 3~5명 대상 베타 테스트** (`qa/BETA_USER_TEST_PLAN.md`)

---

## 6. 실제 브라우저 검수 스크린샷 (`c5e5cf1`, 10종)

| # | 화면 | 뷰포트 | 스크린샷 |
|---:|---|---|---|
| **1** | 학습 설정 — 언어 선택 활성 상태 + 상단 `설/정` 깨짐(`USA-008`) 확인 | 모바일 `390×844` | [v2-390-01-settings-and-lang.png](./screenshots/usability-v2/v2-390-01-settings-and-lang.png) |
| **2** | 시험 대비 — 모의고사 A/B/C + 무작위 실전 모의고사 메뉴 | 모바일 `390×844` | [v2-390-02-mock-forms-menu.png](./screenshots/usability-v2/v2-390-02-mock-forms-menu.png) |
| **3** | 핵심 용어 암기 — 뜻 확인 전 (버튼 `y=670 / 718`) | 모바일 `390×844` | [v2-390-03-flashcard-before.png](./screenshots/usability-v2/v2-390-03-flashcard-before.png) |
| **4** | 핵심 용어 암기 — 뜻 확인 후 (버튼 `y=670 / 718`, 변동 `0px`) | 모바일 `390×844` | [v2-390-03b-flashcard-after.png](./screenshots/usability-v2/v2-390-03b-flashcard-after.png) |
| **5** | 전체 용어 목록 — `Stage` 실시간 검색 및 카드 연결 | 모바일 `390×844` | [v2-390-04-glossary-search.png](./screenshots/usability-v2/v2-390-04-glossary-search.png) |
| **6** | 상세 레슨 — 한국어 H1(`USA-007` 해결) + `<mark>` 하이라이트 및 겹침 토스트 | 모바일 `390×844` | [v2-390-05-lesson-highlight.png](./screenshots/usability-v2/v2-390-05-lesson-highlight.png) |
| **7** | 연습 문제 — 즉시 채점(빨강/초록) 및 상세 해설 | 모바일 `390×844` | [v2-390-06-practice-instant-feedback.png](./screenshots/usability-v2/v2-390-06-practice-instant-feedback.png) |
| **8** | 학습 결과 — 오답 필터 적용(`1,208px`) 및 정답 문항 숨김/접기 | 모바일 `390×844` | [v2-390-07-result-wrong-filter.png](./screenshots/usability-v2/v2-390-07-result-wrong-filter.png) |
| **9** | 실전 모의고사 A — 제출 전 정답·해설 미노출 확인 | 모바일 `390×844` | [v2-390-08-timed-mock-no-leak.png](./screenshots/usability-v2/v2-390-08-timed-mock-no-leak.png) |
| **10** | 데스크톱 연습 즉시 채점 + 우상단 `설/정` 깨짐(`USA-008`) 확인 | 데스크톱 `1280×800` | [v2-1280-01-practice-and-glossary.png](./screenshots/usability-v2/v2-1280-01-practice-and-glossary.png) |
