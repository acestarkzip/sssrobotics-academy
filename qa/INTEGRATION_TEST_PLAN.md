# SSS Robotics Academy — 통합 테스트 계획서 (신규 콘텐츠 · 55문항/60분 모의고사 · PWA)

- **작성자**: Antigravity (QA Engineer, S급로봇연구소)
- **작성 일자**: 2026-12-10 (KST)
- **통합 대상 브랜치**:
  - `origin/feature/app-development` (`3eb531d227c48d0f3e8073390cdd8e1513fddbea`) — 한국어 브랜딩, 30레슨 상세 학습 자료 뷰어, 55문항·60분 가중 모의고사 엔진, `sw.js` v3
  - `origin/feature/openusd-content` (`5ecbe3c`) — `content/curriculum.json`, `content/lessons.json`(30레슨), `content/questions.json`(200문항), `content/sources.json`(49출처), `content/tools/validate_content.py`
  - `feature/pwa-assets` (`3db6405cf1580abf5e0733ee6a5727733220f588`, PR #4) — PWA 브랜드 아이콘 5종

---

## 1. 통합 사전 코드 분석으로 식별한 신규 리스크 (Integration Gaps)

최신 `3eb531d`과 `5ecbe3c`를 사전 교차 검토한 결과, 통합 단계에서 반드시 확인·조정해야 할 **6가지 통합 리스크**를 식별했습니다.

| ID | 심각도 | 영역 | 통합 리스크 내용 | 권장 대응 |
|---|---|---|---|---|
| **INT-GAP-01** | **High** | 기록 · 오답 통합 | `finishBank()`는 결과를 `state.bankHistory`와 `state.bankWrong`에 저장하지만, **`report()`(학습 분석)는 `state.history`만, `wrong()`(오답노트)은 `state.wrong`만 렌더링**함. 결과적으로 55문항 모의고사·영역별 연습의 응시 기록과 오답이 `분석`·`오답` 탭에 전혀 표시되지 않음. | `report()`에 `bankHistory`(도메인별 점수 포함) 섹션 추가 및 `wrong()`에 `bankWrong`(문제은행 오답 복습) 탭/섹션 통합 |
| **INT-GAP-02** | **Medium** | 55문항 출제 알고리즘 | `startBank(true)`는 도메인 수량(`D1:15 / D2:14 / D3:13 / D4:13`)은 정확히 맞추지만, `content/curriculum.json` 권장 **난이도 비율(Beginner 30% · Intermediate 50% · Advanced 20%) 가중 샘플링은 미구현** 상태(도메인 내 단순 랜덤). | 도메인별 난이도 쿼터 샘플링 적용 여부 PM/Tech Lead 확정 |
| **INT-GAP-03** | **Medium** | 55문항 모바일 UX | `bankScreen()`의 `1`~`55` 문항 점프 버튼에 **현재 문항 강조(`.current` / `aria-current`)가 없고**(`BUG-006`), `375x667` 모바일에서 55개 버튼이 7~8줄을 차지해 하단 `제출` 버튼 접근성이 크게 저하됨. | 현재 문항 강조 추가 + 번호판 접기/펼치기(`<details>`) 또는 상단 고정 제출/요약 바 검토 |
| **INT-GAP-04** | **Medium** | PWA 오프라인 초기 적재 | `sw.js` `CORE`에 `content/lessons.json`·`content/questions.json` 및 신규 아이콘 5종이 미포함됨. 온라인에서 해당 화면을 한 번 열면 `cache.put()`으로 캐시되지만, **홈만 방문한 직후 오프라인 전환 시 상세 자료·55문항 모의고사 진입 실패** 가능. 또한 `self.skipWaiting()` 미호출. | PR #4 아이콘 5종을 `manifest.json`/`index.html`/`sw.js` `CORE`에 등록하고, 콘텐츠 JSON 프리캐시 전략 확정 |
| **INT-GAP-05** | **Medium** | 타이머 · 이스케이프 잔여 | `startBank()` 재진입 전 `clearInterval(bankTimer)` 미호출, `finishBank()`에 `time` 필드 누락, `#bankClock` 임박(5분/1분 미만) 경고 색상 부재, 기존 12문항(`lessons`) 경로 `innerHTML` 미이스케이프. | 타이머 정리·임박 경고 색상(`bad`)·`time` 필드 및 기존 경로 `esc()` 통일 적용 |
| **INT-GAP-06** | **Low** | 진도 체계 이원화 | 신규 30레슨(`state.libraryDone`)과 기초 12개(`state.done`) 진도가 별도로 관리되며, `curriculum.json`의 선수과목(`prerequisiteModuleIds`)·권장 복습 비중(`0.2`) 기반 로드맵은 아직 미연동. | 베타 단계 이원화 유지 시 사용자 안내 명확화, 차기 마일스톤에서 통합 로드맵 전환 |

---

## 2. 통합 테스트 케이스 매트릭스 (`IT-01` ~ `IT-22`)

### A. 콘텐츠 스키마 및 로딩 안정성 (4건)

| ID | 테스트 항목 | 절차 및 검증 기준 | 자동화 가능 여부 |
|---|---|---|---|
| `IT-01` | 콘텐츠 정합성 스크립트 실행 | `python3 content/tools/validate_content.py` 실행 → `lessons=30`, `questions=200` (`D1:54/D2:52/D3:48/D4:46`), `sources=49`, `OK` 종료 코드 `0` 확인 (`5ecbe3c` 사전 실행 PASS) | 자동 (`validate_content.py`) |
| `IT-02` | `content/lessons.json` 정상/비정상 로딩 | 정상 시 30개 레슨 `order` 오름차순 정렬 확인; 404/중복 ID/필수 필드 누락 시 오류 메시지 표시 및 기존 기초 로드맵 폴백 버튼 정상 동작 | 자동 (CDP) |
| `IT-03` | `content/questions.json` 정상/비정상 로딩 | 정상 시 200문항 로드 및 `55문항 · 60분`·영역별 4개 버튼 활성화; 55문항 미만·정답 2개·`answer` 불일치 시 차단 메시지 및 `기존 기초 퀴즈` 폴백 동작 | 자동 (CDP) |
| `IT-04` | 비동기 로딩 중 빠른 탭 전환 레이스 컨디션 | `openLibrary()`/`bankMenu()` fetch 지연 중 다른 하단 탭 클릭 → `libraryView`/`bankView` 토큰 증가로 이전 비동기 응답이 현재 화면을 덮어쓰지 않음 확인 | 자동 (CDP 네트워크 스로틀) |

### B. 30레슨 상세 학습 자료 및 진도 (4건)

| ID | 테스트 항목 | 절차 및 검증 기준 | 자동화 가능 여부 |
|---|---|---|---|
| `IT-05` | 30레슨 전체 렌더링 및 이스케이프 검증 | 30개 레슨 순회 시 `summaryEn`, `keyPointsEn`, `explanationKo`, `keyTerms`, `codeExamples`(53개 USDA/Python/Shell 코드 블록 `<primPath>` 등 꺾쇠 포함), `roboticsUseCaseKo`, `commonMistakesKo`가 깨짐·XSS 없이 `esc()` 렌더링되는지 확인 | 자동 (CDP) |
| `IT-06` | 코드 예제 `<details>` 아코디언 동작 | 각 레슨 내 코드 예제 토글 펼침/접힘 및 모바일 `375px`에서 `<pre>` 가로 스크롤(페이지 전체 오버플로우 없음) 확인 | 자동 + 육안 |
| `IT-07` | 안정 ID 기반 읽기 완료 영속성 | 특정 레슨(`L-D2-04`) `읽기 완료` 클릭 → 목록 버튼 `다시 읽기` 전환, 카운트 `1 / 30개 읽기 완료`, 새로고침 후 유지, 기존 기초 12개념 진도(`state.done`)와 충돌 없음 확인 | 자동 (CDP) |
| `IT-08` | 미통합 콘텐츠 환경 우아한 폴백 | `content/` 디렉터리가 없는 배포본에서 `상세 학습 자료` 및 `시험` 진입 시 크래시 없이 안내 문구와 기초 학습/퀴즈 이동 버튼 제공 확인 | 자동 (CDP) |

### C. 55문항 · 60분 실전 모의고사 및 영역별 연습 (7건)

| ID | 테스트 항목 | 절차 및 검증 기준 | 자동화 가능 여부 |
|---|---|---|---|
| `IT-09` | 55문항 도메인 가중 출제 정확성 | `startBank(true)` 10회 반복 실행 시 매 회 총 55문항, 중복 문항 0건, 정확히 `D1:15 / D2:14 / D3:13 / D4:13` 출제 확인 (`TC-18B` 1회 사전 PASS) | 자동 (CDP) |
| `IT-10` | 55문항 난이도 분포 점검 | 10회 샘플링의 `Beginner / Intermediate / Advanced` 비율 측정 및 `curriculum.json` 기준(30/50/20)과의 편차 확인 (`INT-GAP-02` 추적) | 자동 (CDP) |
| `IT-11` | 60분 카운트다운 및 `0:00` 자동 제출 | 초기 `60:00` 표시, 1초 단위 감소, `bankRun.end` 만료 시 `confirm()` 없이 `finishBank()` 자동 채점·결과 저장 확인 (`TC-18B` 사전 PASS) | 자동 (`reverify_unverified.mjs`) |
| `IT-12` | 보기 셔플, 답안 유지, 미응답 경고 및 채점 정확성 | 4지선다 셔플 후 임의 문항 응답/변경/점프 시 선택 ID 유지, 미응답 존재 시 `"미응답 N문항이 남아 있습니다. 제출할까요?"` 경고, 채점 시 영역별 `D1~D4` 정답 수 및 보기 4개 전체 한국어 해설 렌더링 확인 | 자동 (CDP) |
| `IT-13` | 영역별 10문항 비시간제 연습 | `OpenUSD 기초`(D1) / `Composition`(D2) / `Workflow Architecture`(D3) / `Ecosystem`(D4) 각각 10문항 출제, 타이머 미작동(`timed=false`), 제출 시 해당 도메인 집계 및 해설 확인 | 자동 (CDP) |
| `IT-14` | 시험 중 이탈 보호(`navigate` & `beforeunload`) | 55문항 진행 중 하단 탭 클릭 시 확인창(취소 시 유지 / 확인 시 타이머 정지 및 미저장 종료), 새로고침/창 닫기 시 `beforeunload` 트리거, 푸터 외부 링크 새 탭 열림 확인 | 자동 (CDP) |
| `IT-15` | 모바일(`375x667`) 55문항 화면 사용성 | 55개 문항 점프 버튼, 긴 영어 문제(`stem`), 코드형 보기, 상단 `bankClock`, 하단 고정 5탭 간 겹침·가로 오버플로우 및 스크롤 동선 확인 (`INT-GAP-03` 추적) | 브라우저 + 육안 |

### D. 오답노트 및 학습 분석 통합 (2건)

| ID | 테스트 항목 | 절차 및 검증 기준 | 자동화 가능 여부 |
|---|---|---|---|
| `IT-16` | 문제은행 오답(`state.bankWrong`) 연동 | 55문항/영역별 연습에서 틀린 문항은 `bankWrong`에 저장, 미응답은 미저장, 재풀이 정답 시 제거 및 **`오답` 탭 UI 노출 여부** 검증 (`INT-GAP-01` 수정 후 PASS 대상) | 자동 (CDP) |
| `IT-17` | 문제은행 기록(`state.bankHistory`) 분석 연동 | 55문항 및 영역별 응시 이력(날짜·시각·총점·영역별 `D1~D4` 정답률)이 **`분석` 탭 UI에 표시**되고 새로고침 후 유지되는지 검증 (`INT-GAP-01` 수정 후 PASS 대상) | 자동 (CDP) |

### E. PWA 아이콘 연결 · Service Worker v3 · 오프라인 · 실기기 설치 (5건)

| ID | 테스트 항목 | 절차 및 검증 기준 | 자동화 가능 여부 |
|---|---|---|---|
| `IT-18` | PWA 아이콘 5종 규격 및 안전 영역 | `python3 tests/verify_pwa_assets.py .` 실행 전 항목 PASS 확인 (PR #4 기준 PASS 완료) | 자동 (`verify_pwa_assets.py`) |
| `IT-19` | `manifest.json`·`index.html`·`sw.js` 연결 후 Installability | PR #4 병합·연결 후 `node tests/reverify_unverified.mjs --dir .` 실행 시 `TC-31`이 `PASS`(`hasPng192InManifest`, `hasPng512InManifest`, `hasMaskableInManifest`, `hasAppleTouchIconLink`, `installabilityErrors: []`) 확인 | 자동 (`reverify_unverified.mjs`) |
| `IT-20` | Service Worker v3 버전 업그레이드 및 구 캐시 정리 | 구 캐시(`sss-academy-v1`, `sss-academy-v2`)가 있는 브라우저에 신규 `sw.js` 로드 시 구 캐시 자동 삭제 및 신규 캐시 전환 확인 | 자동 (CDP) |
| `IT-21` | 오프라인 상태 콘텐츠·모의고사 복구 | 온라인에서 앱·상세 자료·문제은행 방문 후 오프라인 전환 → 새로고침, 30레슨 열람, 55문항 모의고사 응시·제출·로컬 저장 정상 동작 확인 | 자동 (CDP) |
| `IT-22` | 실기기 모바일 PWA 설치 및 실행 (`TC-31` 최종) | (1) **Android Chrome**: HTTPS 운영 URL 접속 → 설치 배너/메뉴 `앱 설치` → 런처 적응형 아이콘(원형/스쿼클 크롭 시 엠블럼 잘림 없음) 및 standalone 실행 확인<br>(2) **iOS Safari**: 공유 → `홈 화면에 추가` → `S급 아카데미` 이름·180px 불투명 아이콘(검은 테두리 없음) 및 전체 화면 실행 확인 | 수동 (실기기 필수) |

---

## 3. 통합 QA 실행 순서 및 릴리즈 승인 기준

1. **Phase 1 (PR 통합)**: PR #4(`feature/pwa-assets`) + `feature/openusd-content` + `feature/app-development` 통합 브랜치 구성 및 `manifest.json`/`index.html`/`sw.js` 아이콘 연결, `INT-GAP-01`(55문항 기록·오답 UI 노출) 수정.
2. **Phase 2 (자동화 게이트)**: 아래 3개 명령 모두 종료 코드 `0` 달성:
   - `python3 content/tools/validate_content.py`
   - `python3 tests/verify_pwa_assets.py .`
   - `node tests/reverify_unverified.mjs --dir .` (`TC-11`, `REG-01`, `TC-18A`, `TC-18B`, `TC-30`, `TC-31` 전건 `PASS`)
3. **Phase 3 (브라우저·실기기 최종 검수)**: `IT-01`~`IT-22` 전체 실행 및 Android Chrome / iOS Safari 실기기 설치(`IT-22`) 최종 확인 후 `main` 병합 및 운영 배포 승인.
