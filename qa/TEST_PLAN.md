# SSS Robotics Academy — QA Test Plan & Execution Log

- **작성자**: Antigravity (QA Engineer, S급로봇연구소)
- **검수 일자**: 2026-12-10 (KST)
- **검수 대상 브랜치 및 커밋 SHA**:
  - `origin/main` (`8d1440bbeff2a310264964ffc1f1bbfd670745d9`) — BETA v0.2 (운영 URL `https://sssrobotics.com/sssrobotics-academy/` 배포본)
  - `origin/feature/app-development` (`63abde5ba62a5a242be15871e02965e1552419bb`) — BETA v0.3 (원본 저장소 미수정 상태로 `git archive` 임시 로컬 서버에서 브라우저 검증)

---

## 1. 테스트 범위 및 전략

1. **기능 집중 검수 6대 영역**:
   - 맞춤형 학습 기간 (`settings`, `plan`, `road`)
   - D-Day 카운트다운 (`dayNum`, `daysLeft`, `home`)
   - 시간 제한 모의고사 (`mockMenu`, `beginMock`, `mockScreen`, `submitMock`, `finishMock`, `navigate`)
   - 오답노트 (`wrong`, `answer`, `finishMock` 연동)
   - 학습 기록 및 분석 (`report`, `state.history`, 영속성)
   - PWA 기능 (`manifest.json`, `sw.js`, `icon.svg`, 모바일 375x667 뷰포트)
2. **검증 방법 구분**:
   - **실제 브라우저 테스트**: 내장 웹뷰 브라우저에서 실제 클릭·입력·네트워크·콘솔·뷰포트·스크린샷 검증 수행
   - **정적 코드 분석**: `index.html`, `data.js`, `manifest.json`, `sw.js`, `icon.svg` 전체 코드 경로 및 경계 조건 분석
   - **미검증(`NOT_VERIFIED`)**: 환경 제약으로 실제 실행하지 못한 항목은 정상(`PASS`)으로 보고하지 않고 별도 후속 체크리스트로 관리

---

## 2. 테스트 실행 결과 요약

| 총 테스트 항목 | 통과 (`PASS`) | 실패 (`FAIL`) | 미검증 (`NOT_VERIFIED`) |
|---:|---:|---:|---:|
| **32** | **16** | **12** | **4** |

---

## 3. 테스트 케이스 실행 매트릭스 (`TC-01` ~ `TC-32`)

| ID | 영역 | 테스트 항목 | 대상 | 검증 방법 | 결과 | 관련 결함 / 관찰 메모 |
|---|---|---|---|---|---|---|
| `TC-01` | 기본 | 운영 URL(`v0.2`) 초기 로드, HTTP 200, 콘솔 에러 0건 | `main` (운영) | 실제 브라우저 | **PASS** | `BETA v0.2`, 콘솔 에러 0건 |
| `TC-02` | 기본 | `app-development`(`v0.3`) 초기 로드, HTTP 200, 콘솔 에러 0건 | `app-dev` | 실제 브라우저 | **PASS** | `BETA v0.3`, 콘솔 에러 0건 |
| `TC-03` | 배포 | 운영 URL에 v0.3 핵심 기능(`시험`, `분석`) 반영 여부 | `main` (운영) | 실제 브라우저 | **FAIL** | `BUG-001` (운영은 v0.2, 4탭만 존재) |
| `TC-04` | 레이아웃 | 모바일(`375x667`) 가로 오버플로우 없음 및 하단 4탭/5탭 단일 행 배치 | `main`, `app-dev` | 실제 브라우저 | **PASS** | `main` 너비 360px, 4탭·5탭 모두 1줄 정렬 |
| `TC-05` | 학습 기간 | 프리셋(`3일`/`7일`/`14일`/`30일`) 클릭 시 `#period`·`#target` 동기화 | `main` (운영) | 실제 브라우저 | **PASS** | 4개 프리셋 날짜 정확히 일치 |
| `TC-06` | 학습 기간 | 비정상 입력(`0`, `91`, `-5`, `""`, `1.5`, 당일/과거/+95일) 차단 및 `#err` 표시 | `main` (운영) | 실제 브라우저 | **PASS** | 전 케이스 저장 차단 및 오류 메시지 표시 |
| `TC-07` | 학습 기간 | 유효 기간(`7일`) 저장 후 로드맵 7일 분배 및 새로고침 영속성 | `main` (운영) | 실제 브라우저 | **PASS** | 12개 개념 7일 분배(2/2/2/1/2/2/1), 리로드 유지 |
| `TC-08` | 학습 기간 | 로드맵 경유 개념 1개 완료 시 진도(`8%`)·남은 개념(`11`)·재배치 갱신 | `main` (운영) | 실제 브라우저 | **PASS** | 11개 개념 7일 재배치 및 `완료한 개념` 추가 |
| `TC-09` | 학습 기간 | 완료 개념 0개일 때 `완료한 개념` 섹션 빈 상태 안내 UI | `main` (운영) | 실제 브라우저 | **FAIL** | `BUG-013` (빈 카드만 렌더링) |
| `TC-10` | D-Day | 기본 `D-14` 및 7일 변경 후 `D-7`·시험 예정일 갱신 및 새로고침 유지 | `main` (운영) | 실제 브라우저 | **PASS** | `2026-12-24` → `2026-12-17` (`D-7`) 유지 |
| `TC-11` | D-Day | `localStorage` 기반 D-Day 당일·과거일·95일 초과 런타임 DOM 렌더링 | `main`, `app-dev` | 미검증 (정적 검토만) | **NOT_VERIFIED** | `localStorage` 직접 주입 제한 (`BUG-005`, `BUG-009` 정적 식별) |
| `TC-12` | 모의고사 | `시험` 메뉴 진입 및 `모의 연습 시작` 시 12문항·15분 타이머 카운트다운 | `app-dev` | 실제 브라우저 | **PASS** | `15:00` → `14:58` 정상 카운트다운 |
| `TC-13` | 모의고사 | 보기 선택(`.selected`), 진행률 바, `이전`/`다음`/문항 점프 시 답안 유지 | `app-dev` | 실제 브라우저 | **PASS** | Q1↔Q2↔Q1 이동 후 선택 유지 확인 |
| `TC-14` | 모의고사 | `1`~`12` 문항 점프 버튼의 현재 풀이 중 문항 시각적 강조/식별 | `app-dev` | 실제 브라우저 | **FAIL** | `BUG-006` (현재 문항 클래스·`aria-current` 없음) |
| `TC-15` | 모의고사 | 진행 중 하단 탭 클릭 시 이탈 확인창(취소 시 유지 / 확인 시 미저장 종료) | `app-dev` | 실제 브라우저 | **PASS** | 취소 시 시험 유지, 확인 시 기록 미저장 종료 |
| `TC-16` | 모의고사 | 미응답 문항 존재 시 제출 확인창 경고 안내 여부 | `app-dev` | 실제 브라우저 | **FAIL** | `BUG-007` (9문항 미응답 경고 없이 제출 확인) |
| `TC-17` | 모의고사 | 제출 후 점수(`%`), 정답/미응답 집계, 12문항 개별 해설 표시 | `app-dev` | 실제 브라우저 | **PASS** | `17%` (`2/12 정답 · 미응답 9개`) 및 12개 해설 카드 확인 |
| `TC-18` | 모의고사 | 15분 제한 시간 만료(`0:00`) 시 자동 제출(`finishMock`) 동작 | `app-dev` | 미검증 (정적 검토만) | **NOT_VERIFIED** | 15분 대기/시계 모킹 미수행 |
| `TC-19` | 모의고사 | 외부 링크(`공식 학습 가이드`)·새로고침·뒤로가기 이탈 보호 및 임박 타이머 경고 | `app-dev` | 정적 코드 분석 | **FAIL** | `BUG-008` (`target="_blank"`/`beforeunload`/임박 색상 부재) |
| `TC-20` | 오답노트 | 개념 확인 문제 오답 시 피드백·선택지 비활성화 및 오답노트 자동 등록 | `main` (운영) | 실제 브라우저 | **PASS** | 4개 옵션 `disabled`, 오답노트 자동 추가 |
| `TC-21` | 오답노트 | 모의고사 오답·미응답 문항의 오답노트 연동 등록 | `app-dev` | 실제 브라우저 | **PASS** | 오답 1 + 미응답 9 = 10개 카드 등록 (`BUG-007` 정책 확인 필요) |
| `TC-22` | 오답노트 | 오답노트 `다시 풀기` 정답 시 오답 제거 및 `완료 개념(state.done)` 반영 | `main` (운영) | 실제 브라우저 | **FAIL** | `BUG-002` (오답 제거되나 `학습 진도 0%` 유지) |
| `TC-23` | 오답노트 | 오답 카드 내 문제·정답 표시 및 전체 오답 연속 풀이 지원 | `main`, `app-dev` | 실제 브라우저 | **FAIL** | `BUG-014` (제목·해설만 표시, 전체 풀기 없음) |
| `TC-24` | 학습 기록 | 모의고사 제출 시 `학습 분석` 통계·역순 기록 및 새로고침 영속성 | `app-dev` | 실제 브라우저 | **PASS** | 2건(`0/12`, `2/12`) 및 통계 리로드 후 유지 |
| `TC-25` | 학습 기록 | 동일 날짜 다회 응시 시 기록 구분(시각/회차/소요시간/정답률) 가능 여부 | `app-dev` | 실제 브라우저 | **FAIL** | `BUG-010` (두 행 모두 `2026-12-10`만 표시) |
| `TC-26` | 학습 기록 | 일반 퀴즈·개념 확인 이력 기록 및 학습 데이터 초기화 지원 | `app-dev` | 정적 코드 분석 | **FAIL** | `BUG-011` (`finishMock`만 기록, 초기화 버튼 없음) |
| `TC-27` | PWA | `manifest.json`, `sw.js`, `icon.svg` HTTP 200 및 매니페스트 기본 필드 | `main` (운영) | 실제 브라우저 | **PASS** | 3개 리소스 모두 HTTP 200 확인 |
| `TC-28` | PWA | 설치 요건 아이콘(`192`/`512` PNG, `maskable`) 및 `icon`·`apple-touch-icon` 링크 | `main`, `app-dev` | 브라우저 + 정적 | **FAIL** | `BUG-003` (SVG 단일 아이콘, `<head>` 링크 누락, subpath `favicon.ico` 404) |
| `TC-29` | PWA | `sw.js` 온라인 캐시 갱신(`cache.put`) 및 버전 교체 시 구 캐시 정리 | `main`, `app-dev` | 정적 코드 분석 | **FAIL** | `BUG-004` (`v1` 고정, `cache.put`·`skipWaiting`·정리 누락) |
| `TC-30` | PWA | Service Worker 런타임 등록 상태, `Cache Storage` 실측 및 오프라인 새로고침 | `main`, `app-dev` | 미검증 (정적 검토만) | **NOT_VERIFIED** | `evaluate`/오프라인 에뮬레이션 제한 |
| `TC-31` | PWA | 실기기(Android Chrome / iOS Safari) 앱 설치 및 홈 화면 추가 동작 | `main`, `app-dev` | 미검증 | **NOT_VERIFIED** | 실기기 환경 미연결 |
| `TC-32` | 공통/보안 | `innerHTML` 이스케이프 처리 및 하단 `<nav>` 현재 활성 탭 표시 | `main`, `app-dev` | 브라우저 + 정적 | **FAIL** | `BUG-012` (이스케이프 부재), `BUG-016` (활성 탭 표시 부재) |

---

## 4. 미검증 항목(`NOT_VERIFIED`) 재검수 실행 가이드

차기 회귀 QA(또는 Technical Lead 패치 직후)에서 아래 절차를 반드시 실행해야 합니다.

1. **`TC-11` (D-Day 경계 런타임)**:
   - Chrome DevTools → Application → Local Storage에서 `sss-academy-v1`의 `target`을 오늘, 3일 전, 95일 후로 각각 수정 후 새로고침하여 홈·로드맵·설정 화면 표시 및 저장 동작 확인.
2. **`TC-18` (모의고사 타임아웃 자동 제출)**:
   - DevTools Console 또는 테스트 플래그로 `mock.end = Date.now() + 3000` 설정 후 3초 경과 시 `0:00` 도달과 함께 `finishMock()`이 자동 호출되고 결과가 저장되는지 확인.
3. **`TC-30` (Service Worker & 오프라인 복구)**:
   - Chrome DevTools → Application → Service Workers에서 `sw.js` Activated 상태 확인 → Cache Storage 내 캐시 버전 및 파일 목록 확인 → Network 탭 `Offline` 체크 후 `/` 및 `/index.html` 새로고침 복구 검증.
4. **`TC-31` (실기기 PWA 설치)**:
   - Android Chrome에서 설치 프롬프트 및 런처 아이콘 확인, iOS Safari에서 공유 → 홈 화면에 추가 시 180x180 아이콘 및 standalone 화면 확인.

---

## 5. 릴리즈 승인 기준 (Exit Criteria)

- `Critical` 결함 **0건** 유지
- `High` 결함(`BUG-001`~`BUG-004`) **전건 해결 및 재검증 PASS**
- `NOT_VERIFIED` 4건(`TC-11`, `TC-18`, `TC-30`, `TC-31`) **실측 완료 및 PASS**
- `origin/feature/openusd-content` 병합 시 `BUG-012`(HTML 이스케이프) 적용 및 30문항 기준 회귀 테스트 PASS
