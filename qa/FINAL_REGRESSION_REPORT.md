# SSS Robotics Academy — 최종 베타 회귀 QA 보고서 (`0b5b0c5`)

- **작성자**: Antigravity (QA Engineer, S급로봇연구소)
- **검수 일자**: 2026-12-10 (KST)
- **검수 대상 브랜치 및 커밋 SHA**:
  - 최종 통합 후보 브랜치: `origin/release/beta-integration` — **`0b5b0c597819155a07a9a7aae4e4db4d52757202`**
    - 포함 수정 커밋: `0743c2d` (*Fix round 3 QA: stale progress counts, translation fallback and backup retry*)
    - 포함 콘텐츠 커밋: `25b549fd1c070f64257c83e84a728378deab4f39` (*Add Korean question bank (`stemKo`, `options[].textKo`) for all 200 questions*)
  - 기존 운영 `origin/main` SHA (롤백 기준): `8d1440bbeff2a310264964ffc1f1bbfd670745d9`
- **신규 모바일 가독성 증빙 스크린샷 (`375x667`)**:
  - 한국어 모드 연습: [`qa/screenshots/v0.5-final-mobile-practice-ko-375x667.png`](./screenshots/v0.5-final-mobile-practice-ko-375x667.png)
  - 한영 병행 모드 연습: [`qa/screenshots/v0.5-final-mobile-practice-both-375x667.png`](./screenshots/v0.5-final-mobile-practice-both-375x667.png)
  - 영어 모의고사 → 한국어 결과 해설: [`qa/screenshots/v0.5-final-mobile-mock-result-ko-375x667.png`](./screenshots/v0.5-final-mobile-mock-result-ko-375x667.png)

---

## 1. 최종 판정 요약 (Executive Verdict)

| 항목 | 최종 결과 | 비고 |
|---|---|---|
| **통합 자동화 테스트 (`IT-01`~`IT-22` + `NF-01`~`NF-07` + `CONSOLE`)** | **29 PASS / 0 FAIL / 1 NOT_VERIFIED** | 자동화 스위트 **17/18 PASS · 0 FAIL · 1 NOT_VERIFIED**, 콘솔 에러 **0건** |
| **미해결 Critical / High / Medium 결함** | **Critical 0 · High 0 · Medium 0** | 1~3차의 모든 Critical·High·Medium 결함 해결 검증 완료 |
| **잔여 및 신규 Low 개선 항목** | **4건 (Low)** | `BUG-021`(일부), `BUG-022`, 신규 `BUG-023`, `BUG-024` (베타 출시 차단 사유 아님) |
| **200문항 한국어 번역 데이터** | **200/200 완비 (PASS)** | `stemKo` 200/200, `options[].textKo` 800/800, 누락·중복 0건, `<`·`>` 이스케이프 5건 통과 |
| **실제 스마트폰 검증 (`IT-22`)** | **미검증 (`NOT_VERIFIED`)** | Android Chrome / iOS Safari 실기기 PWA 설치·오프라인·갱신은 실기기 수동 확인 유지 |
| **최종 베타 배포 가능 여부 판정** | **베타 출시 승인 권고 (GO FOR BETA)** | 제한적 교육생(3~5명) 베타 배포 기술 기준 충족. 배포 직후 실기기 `IT-22` 1회 수동 점검 조건 |

---

## 2. `BUG-018` ~ `BUG-022` 수정 확인 및 잔여 결함 현황

| ID | 기존 심각도 | `0b5b0c5` 판정 | 실측 검증 결과 |
|---|---|---|---|
| **BUG-018** | Medium | **수정 완료 (PASS)** | `detailedRoad()`가 `library.filter(l => (state.libraryDone||[]).includes(l.id)).length`로 변경되어, `state.libraryDone`에 stale ID 주입 시에도 홈(`남은 레슨 29`)·로드맵(`읽기 완료 1/30`) 일치 (`IT-07` PASS) |
| **BUG-019** | Medium | **수정 완료 (PASS)** | (1) 미번역 클론 테스트 시 상단 단일 배너(`한국어 번역 준비 중인 문항입니다.`) 1회만 출력되고 기존 `(한국어 준비 중)` 5회 반복 제거 확인 (`untransBannerCount: 1`, `oldNoisyCount: 0`). (2) `bankWrongPage()`가 `bilingual(q.stem, q.stemKo, languageMode())`를 사용해 `ko` 모드에서 한국어 지문 정상 출력 (`wrongRespectsKo: true`) |
| **BUG-020** | Low | **수정 완료 (PASS)** | `importProgress()` 확인창 취소 시 `#backupMsg`에 `"복원이 취소되었습니다."` 출력, 오류·취소 모두 `finally`에서 `#backupFile.value = ''` 초기화 확인 (`inputClearedAfterErr: true`, `inputClearedAfterCancel: true`) |
| **BUG-021** | Low | **부분 수정 (잔여 Low 1건)** | `flashcards()`(`showCard`) 하단에 `홈으로` 버튼 추가 확인 (`hasHomeBtn: true`). `bookmarkPage()` 목록 카드별 개별 북마크 해제 버튼(`hasSingleRemoveBtn: false`)은 후속 개선 백로그 유지 |
| **BUG-022** | Low | **미수정 (백로그 Low)** | `sw.js` v4 `self.skipWaiting()` 미호출 및 기초 12문항 경로 잔여 사항(`esc()` 미적용, 하단 탭 활성 표시, `legacyHome`/`legacyRoad` 데드 코드)은 베타 비차단 백로그 유지 |

---

## 3. 실제 한국어 번역 데이터 200문항 검증

`origin/release/beta-integration` (`0b5b0c5`)의 `content/questions.json` 전수 자동 검사 및 `content/tools/validate_content.py` 결과:

- **`validate_content.py`**: `lessons=30 questions=200 sources=49`, `per domain: {'D1': 54, 'D2': 52, 'D3': 48, 'D4': 46}`, `difficulty: {'Beginner': 68, 'Intermediate': 97, 'Advanced': 35}`, `answer letters: {'A': 50, 'B': 51, 'C': 50, 'D': 49}` → **`OK`**
- **한국어 필드 전수 감사**:
  - `stemKo` 존재 및 비어 있지 않음: **200 / 200** (한글 `[가-힣]` 포함 **200 / 200**, 누락 **0건**)
  - `options[].textKo` 존재 및 비어 있지 않음: **800 / 800** (누락 **0건**)
  - 동일 문항 내 중복 `textKo` 보기: **0건**
  - 영문과 동일한 기술 식별자/키워드 보기(`doc`, `defaultPrim`, `def`, `over` 등): **128 / 800**
  - `<` / `>` 꺾쇠 포함 한국어 보기 **5건** (`Q-D1-011` B, `Q-D2-006` C, `Q-D2-029` A/B/C): 실제 브라우저 `ko`/`both` 렌더링 시 미이스케이프 태그·깨짐 **0건** 확인

---

## 4. 한국어 · 한영 병행 · 영어 모드 가독성 및 영어 모의고사·해설 검증

- **한국어(`ko`) / 한영 병행(`both`) / 영어(`en`) 모드 (`NF-02` PASS)**:
  - `375x667` 모바일 뷰포트에서 `ko`·`both` 모드 가로 오버플로우 **0건**, 실제 번역 문항에서 번역 준비 중 배너 미표시(`koHasFallbackBanner: false`).
  - 연습 문제 풀이 중 `ko` → `both` → `en` 전환 시 선택 답안 유지(`keptAfterBoth: true`, `keptAfterEn: true`).
  - 육안 검수([한국어](./screenshots/v0.5-final-mobile-practice-ko-375x667.png), [한영 병행](./screenshots/v0.5-final-mobile-practice-both-375x667.png)): 문항과 4개 보기의 계층 대비(영문 흰색 + 한국어 `#b5c8bb`)가 명확하고 가독성이 우수함.
- **영어 모의고사 및 한국어 결과 해설 (`IT-09`~`IT-15`, `NF-02` PASS)**:
  - 55문항·60분 실전 모의고사는 `state.questionLanguage === 'ko'` 상태에서도 `실전 영어 모드`로 영문 지문·보기만 강제 고정(`timedLockedToEn: true`)되며 시험 중 언어 전환이 차단됨(`timedBlocksLangChange: true`).
  - 제출 후 `시험 결과` 화면([결과 증빙](./screenshots/v0.5-final-mobile-mock-result-ko-375x667.png))에서는 사용자 언어 모드에 맞춰 한국어/한영 문항 지문(`resultHasKoStem: true`), `explanationKo` 해설, 그리고 보기 4개별 한국어 해설(`resultHasKoExplanations: true`)이 정상 표시됨.

---

## 5. 기존 통합 자동화 테스트 재실행 결과 (`0b5b0c5`)

| 실행 도구 | 결과 | 요약 |
|---|---|---|
| `tests/verify_pwa_assets.py` | **PASS** | 5종 아이콘 규격·불투명도·W3C maskable 안전 영역(`143.72px <= 204.80px`) 통과 |
| `content/tools/validate_content.py` | **PASS** | 30레슨·200문항·49출처 무결성 통과 |
| `tests/integration_r3.mjs` (Headless Chrome CDP) | **17 PASS / 0 FAIL / 1 NOT_VERIFIED** | `IT-01`~`IT-21`, `NF-01`~`NF-07`, `CONSOLE`(0건) 전건 PASS · **`IT-22` 실제 스마트폰 설치만 `NOT_VERIFIED`** |

---

## 6. 신규 발견 항목 (Critical 0 · High 0 · Medium 0 · Low 2)

3차 이후 실제 200문항 한국어 데이터 기반 육안·자동 검수에서 발견된 비차단(Low) UX 개선 항목 2건입니다.

| ID | 심각도 | 검증 출처 | 요약 및 권장 수정 방안 |
|---|---|---|---|
| **BUG-023** | **Low** | 정적 + 브라우저 | **한영 병행(`both`) 모드에서 영문과 동일한 키워드 보기(128/800개, 예: `doc`, `defaultPrim`, `def`, `over`)가 위아래로 2번 중복 표시됨.**<br>**권장 수정**: `bilingual()`에서 `mode === 'both' && ko.trim() === String(en).trim()`이면 `esc(en)`만 1회 출력. |
| **BUG-024** | **Low** | 브라우저(육안 검수) | **`finishBank()` 결과 카드의 `내 답:` / `정답:` 줄이 `languageMode() === 'ko'`에서도 영문 `o.text`로만 출력됨** (상단 지문과 하단 보기 4개 해설은 한국어로 출력됨).<br>**권장 수정**: `내 답:` / `정답:` 출력에도 `bilingual(o.text, o.textKo, languageMode())` 또는 `languageMode()==='ko' ? o.textKo : o.text` 적용. |

---

## 7. 최종 베타 배포 가능 여부 판정

- **판정: 베타 출시 승인 권고 (GO FOR BETA — 조건부 실기기 1회 확인)**
  - **승인 근거**:
    1. **Critical 0건 · High 0건 · Medium 0건**, 런타임 콘솔 에러 **0건**.
    2. 1~3차 QA에서 식별된 모든 High/Medium 결함(`BUG-002`, `003`, `004`, `005`, `006`, `007`, `008`, `009`, `010`, `018`, `019`, `INT-GAP-01`~`03`) 수정 완료 및 자동화 회귀 통과.
    3. 30레슨·200문항 한국어 번역 완비, 55문항/60분 가중 모의고사(영역·난이도), 오프라인 SW v4(14개 파일 사전 캐싱 + 오프라인 30레슨·55문항 실행), JSON 백업/복원 보안 검증 모두 통과.
  - **출시 직후/직전 필수 수동 확인 (`NOT_VERIFIED` 유지)**:
    - **`IT-22`**: PM 또는 테스터 실기기(**Android Chrome**, **iOS Safari**)에서 HTTPS URL 접속 후 PWA 설치·홈 화면 아이콘 크롭·오프라인 실행·새 버전 갱신 1회 확인.
  - **후속 마이너 업데이트 권장**: `BUG-021`(북마크 개별 해제), `BUG-022`(`sw.js` `skipWaiting` 및 기초 경로 정리), `BUG-023`(동일 키워드 보기 중복 제거), `BUG-024`(결과 `내 답`/`정답` 언어 통일).
