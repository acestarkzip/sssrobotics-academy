# S급로봇연구소 아카데미 — 정식 출시 수준 품질 감사 및 안정화 보고서

- **감사 일시**: 2026-12-12 (KST)
- **대상 저장소**: `acestarkzip/sssrobotics-academy`
- **운영 서비스**: `https://academy.sssrobotics.com`
- **기준 커밋 (`origin/main` 실운영)**: `969239f` (`Merge PR #36 feature/release-polish-20261212` — `beta-v0.9.13-2026.12.12` / `beta-2026.12.12.2` / SW `sss-academy-v30`)
- **감사 브랜치**: `qa/production-quality-audit-20261212` (GPT `feature/release-gate-20261212` 및 Claude `feature/associate-content-phase4`와 파일 충돌 **0건**)
- **감사 원칙**: 기존 감사 자산(`qa/content-full-audit-20261212`, `qa/pre-release-full-qa-20261212`, `fix/backend-translate-cjk-guard-20261212`, `qa/backend-final-qa-20261212`)을 재활용해 중복 검수를 제거하고, 신규 변경분과 미구축 영역(13단계 실브라우저 E2E, 보안·데이터 무결성 게이트, CI 연동 배포 차단 파이프라인, Slow 3G, Claude Phase 4 8·9회차 델타)을 실측 검증했습니다.

---

## 0. 전체 품질 평가 점수 및 산정 근거

### 0.1 영역별 가중 품질 점수 (100점 만점)

| 평가 영역 | 배점 | 현재 운영 (`969239f`) | 통합 PR 반영 후 예상 | 산정 근거 및 주요 감점 사유 |
|---|---:|---:|---:|---|
| **1. 사용자 시나리오 완성도 (E2E)** | 20 | **17.0** | **19.5** | 13단계 E2E 중 12단계 완벽 통과; **P0 `STAB-001`(코드 11문항 미표시 -2.0)**, **P1 `REC-001`(완전 종료 후 복원 -0.5)**, **P1 `UI-002`(하단 드래그 툴바 겹침 -0.5)** |
| **2. 교육 콘텐츠 정확성·완성도** | 25 | **21.0** | **24.0** | 751개 항목 전수 검수 기준 구조/정답/쿼터 100% 정상; 단, 기존 52건 내용/번역/해설 개선 PR(`5cf3604`) 미병합(-2.5), 코드 미표시로 11문항 실질 풀이 불가(-1.5) |
| **3. 보안 및 데이터 무결성** | 15 | **13.0** | **14.0** | XSS·프로토타입 오염·비밀키·Worker CORS/Rate-Limit/Timed 차단 100% 통과; 단, GitHub Pages 보안 헤더(`CSP`/`HSTS`/`Referrer-Policy`) 부재(-1.0), 클라우드 동기화 미활성(-1.0, 미검증) |
| **4. 배포 및 업데이트 안정성** | 15 | **11.5** | **14.5** | `969239f`에서 CI 5/5 복구·버전 동기화 완료; 단, GitHub Pages가 **CI 실패 시 배포를 차단하지 않는 구조(`DEP-002`, -2.5)**, `.nojekyll` 부재(-0.5), 실기기 업데이트 미검증(-0.5) |
| **5. 성능 및 호환성 (CWV/A11y)** | 15 | **11.0** | **14.0** | Mobile Lighthouse `99`(CLS `0`), Slow 3G `2.2s`, 오프라인 정상; 단, **Desktop CLS `0.73` / 성능 `77`(`PERF-001`, -2.0)**, WCAG 2.5.3 `label-content-name-mismatch` 4건(-0.5), 실기기 5종 `NOT_VERIFIED`(-1.5) |
| **6. 자동화 테스트 커버리지** | 10 | **8.0** | **9.5** | 기존 단위/회귀 5종 우수; 본 브랜치에서 실브라우저 13단계 E2E·보안 게이트·콘텐츠 품질 게이트·배포 차단 워크플로 4종 추가(+1.5) |
| **총점** | **100** | **81.5 / 100** | **95.5 / 100** | **상용 정식 출시 기준(90점 이상 & P0 0건) 대비 현재 8.5점 미달 → PR 통합 및 실기기 스모크 완료 시 정식 출시 기준 충족** |

### 0.2 전체 테스트 집계 (실실행 기준, 추정·미실행 제외)

| 구분 | 건수 | 비고 |
|---|---:|---|
| **전체 감사 항목 수** | **76** | E2E 13 + 콘텐츠 12 + 보안/무결성 14 + 배포/업데이트 10 + 성능/호환성 17 + 자동화 10 |
| **성공 (PASS)** | **58** | 실제 Chrome 159 CDP·Node CI 7종·Lighthouse Mobile/Desktop·실운영 Worker/HTTP 헤더 실행 검증 |
| **실패 (FAIL — 운영 `969239f` 잔여 결함)** | **8** | `P0 1건`, `P1 4건`, `P2 3건` (이 중 6건은 기존 QA 안정화·콘텐츠·백엔드 PR에 이미 수정 코드 준비 완료) |
| **미검증 (`NOT_VERIFIED`)** | **10** | 실기기 5종(Windows/Android/iPhone/macOS Safari/Samsung Internet), Android 실기기 번역 OS 팝업, 미활성 클라우드 동기화(`enabled:false`), 실기기 PWA 업데이트 2건, 관리자 Gmail 실수신 확인 |

---

## 1. 전체 사용자 시나리오 검증 (13단계 실브라우저 E2E)

신규 자동화 스위트 [`tests/e2e-user-journey.mjs`](../tests/e2e-user-journey.mjs)를 **실운영(`https://academy.sssrobotics.com/`, `beta-v0.9.13`)**과 **로컬 `969239f`** 양쪽에서 실제 Chrome 159 CDP로 실행했습니다.

| 단계 | 시나리오 | 실운영(`969239f`) 실측 결과 | 판정 |
|---|---|---|---|
| 1 | 신규 사용자 접속 & 버전 일치 | `ACADEMY_BUILD === release.json` (`beta-2026.12.12.2` / `beta-v0.9.13-2026.12.12`), 콘솔·페이지 오류 `0` | **PASS** |
| 2 | 앱 설치 UI & PWA 안내 | 상단 설치 카드, QR코드(`academy-qr.svg`), 3개 기기별 안내 탭 정상 | **PASS** |
| 3 | 시험 일정(D-Day) 설정 | `openExamDate()` → `2027-02-15` 저장 및 상태 반영 | **PASS** |
| 4 | 레슨 학습·완료·하이라이트 | 30개 레슨 로드, 레슨 1 진입, 하이라이트 `<mark>` 생성 및 완료 기록(`libraryDone`) 저장 | **PASS** |
| 5 | 영어 드래그·AI 번역(동의/철회) | 1클릭 자동 번역, 기기 내 미지원 시 서버 자동 전환, 동의 최초 1회 저장(`confirmsAfterTwo: 1`), 설정 철회 정상 | **PASS** |
| 6 | 단어장 저장 & 검색 | 번역문 포함 `state.expressions` 저장 → 단어장 화면 노출 확인 | **PASS** |
| 7 | 문제 풀이(즉시 해설·코드 문항) | 즉시 채점·오답 해설·북마크 정상; **단 `Q-D1-006` 코드 스니펫 미표시 (`codeSnippetRendered: false`, P0 `STAB-001`)** | **FAIL (P0)** |
| 8 | 오답노트 복습·삭제·새로고침 | 개별 오답 삭제 → 새로고침 후 재출현 `false`, `bankHistory`·`bookmarks` 100% 보존 | **PASS** |
| 9 | 55문항 실전 모의고사 | `M1` 55문항·`60:00` 타이머, 번역 버튼 숨김 + `serverTranslate()` `timed` 예외 차단, 제출 → `bankResult` | **PASS** |
| 10 | 성적 분석 리포트 | `bankReport()` 영역별 분석·정답률 렌더링 정상 | **PASS** |
| 11 | 데이터 백업 & 복원 라운드트립 | `cleanState` 내보내기/불러오기 후 시험일·완료 레슨·하이라이트·단어장·성적·북마크 100% 보존 | **PASS** |
| 12 | Slow 3G & 오프라인/재연결 | Slow 3G(`50KB/s, 400ms`) `2,204ms` 로드, SW `sss-academy-v30` 활성화, 오프라인 새로고침 후 레슨 `30`·문제 `200` 정상 로드 | **PASS** |
| 13 | 반응형·다크/라이트 모드 | Dark/Light × `390×844` / `844×390` / `1280×800` 가로 오버플로우 `0`건 | **PASS** |

---

## 2. 교육 콘텐츠 전수 검수 (기존 전수 검수 재활용 + Phase 4 델타 감사)

### 2.1 운영 `content/associate-v2/` 전수 검증 결과 (`tools/check-content-quality.mjs` + `qa/content-full-audit-20261212` `5cf3604`)
- **자동 정합성 게이트 (`tools/check-content-quality.mjs`)**: **PASS**
  - 레슨 **30개**, 연습문제 **200문항**, 실전 모의고사 **110문항(`M1`·`M2`)**, 코드 포함 **11문항**, 도식 SVG **3종**, 보충 자료 Markdown **5종**
  - 단일 정답 일치율 **100%**, `D1:15 / D2:14 / D3:13 / D4:13` 및 `Beginner:17 / Intermediate:27 / Advanced:11` 공식 출제 비율 **100%**, `stem+code` 기준 완전 중복 **0건**, 오기 API 명칭(`Usd.Stage.OpenAsAnonymous` 등) **0건**.
- **기존 전수 감사 PR 재활용 (`qa/content-full-audit-20261212`, 커밋 `5cf3604`)**:
  - 751개 전체 콘텐츠(레슨·문제·선택지·해설·요약집·FAQ·용어집)를 NVIDIA OpenUSD 공식 문서(`docs.nvidia.com/learn-openusd`, `openusd.org/release/api`) 대조 검수하여 **52건의 기술 표현·번역·오답 해설 정확성 개선**을 별도 PR에 완료했습니다. 중복 검수 대신 해당 PR의 PM/Claude 검토·병합을 권장합니다.

### 2.2 Claude 신규 개발 델타 감사 (`origin/feature/associate-content-phase4`, 커밋 `088d534`)
- Claude가 추가한 **실전 모의고사 8·9회차 포함 총 9세트(`M1`–`M9`, 495문항)**를 비충돌 방식(`git show`)으로 감사한 결과:
  - 고유 ID `495/495`, 정답 불일치 `0`, 한국어 누락 `0`, 오기 API 명칭 `0`으로 데이터 품질이 매우 우수함.
  - **핵심 발견 (`STAB-001` 영향 확대)**: 495문항 중 **41문항이 `q.code` 코드 스니펫에 의존**하며, 그중 **15문항은 `QM-01-009`와 동일한 범용 지문을 공유**하고 `q.code`로만 구별됩니다. 따라서 `STAB-001`(`questionCodeBlock(q)`)을 `main`에 병합하기 전에는 모의고사 3~9회차를 통합해서는 안 됩니다.

---

## 3. 보안 및 데이터 무결성 감사 (`tools/check-security-integrity.mjs` + 실운영 헤더)

| 항목 | 검증 결과 | 근거 및 비고 | 판정 |
|---|---|---|---|
| **XSS 및 입력값 검증** | Markdown(`resourceMarkup`), 하이라이트, 메모, 단어장, 북마크 대상 7종 XSS 페이로드(`<script>`, `<img>`, `<svg>`, `<iframe>`, `javascript:`, `data:`) 전량 차단 | `tools/check-security-integrity.mjs` 실실행 | **PASS** |
| **Prototype Pollution 방어** | `__proto__`, `constructor` 키 유입 시 `cleanState`에서 차단(`Object.hasOwn(..., 'constructor') === false`) | `tools/check-security-integrity.mjs` 실실행 | **PASS** |
| **비밀키·토큰·PII 노출 검사** | 프런트엔드(`index.html`, `cloud-config.js` 등) 및 백엔드 Worker 파일 내 `re_`, `ghp_`, `AKIA`, `service_role`, 관리자 이메일 노출 **0건**, 외부 원격 `<script src="http...">` **0건** | 정적 스캔 + `tools/check-security-integrity.mjs` | **PASS** |
| **API 악용 방지 (Feedback & Translate Workers)** | 비인가 Origin(`https://evil.example`) **`403`** 차단(실운영 `OPTIONS` 확인 + 로컬 Worker 핸들러 검증), IP/전역 Rate-Limit **`429`**, 과대 본문 **`400`**, 모의고사 `timed:true` **`403`**, `Idempotency-Key` 중복 발송 방지, `credentials:'omit'` | 실운영 `curl` + `worker.mjs` 직접 호출 검증 | **PASS** |
| **HTTP 보안 헤더 (`SEC-001`, P2)** | `https://academy.sssrobotics.com/`는 `HTTP/2 200` + `301` HTTPS 리디렉션 정상이나, GitHub Pages 기본 응답에 `Strict-Transport-Security`, `Content-Security-Policy`, `X-Content-Type-Options`, `Referrer-Policy` 미포함 | 실운영 `curl -sI` 확인 (`<meta>` CSP/Referrer-Policy 또는 Cloudflare Proxy로 보강 권장) | **FAIL (P2)** |
| **학습 기록 유실·중복·롤백** | `cleanState` 중복 제거(`Set`), `removeReviewEntry` 저장 실패 시 롤백, `sw.js` `localStorage` 비접촉 확인 | `check-preview.mjs` + `check-security-integrity.mjs` | **PASS** |
| **동시 접속·데이터 충돌** | `account-sync.js`의 `revision` 기반 충돌 감지 및 게스트 키 격리 로직 검증 완료; 단 실운영 `cloud-config.js` `enabled: false`로 실제 다중 기기 동기화 미실행 | `check-account-sync.mjs` PASS / 실동기화 `NOT_VERIFIED` | **PARTIAL (`NOT_VERIFIED`)** |

---

## 4. 배포 및 업데이트 검증 & 배포 차단 구조 구축

### 4.1 현황 진단
- **실행 버전 vs 서버 버전 일치**: 실운영 `https://academy.sssrobotics.com`은 `969239f` (`beta-v0.9.13-2026.12.12` / `beta-2026.12.12.2` / SW `sss-academy-v30`)와 일치하며, 기존 5종 CI도 `969239f`에서 모두 PASS로 복구되었습니다.
- **핵심 구조 결함 (`DEP-002`, P1)**: 직전 커밋(`409a4cd`→`2d70a76`)에서 CI 2개 스크립트가 실패한 상태에서도 GitHub Pages가 자동으로 운영 배포를 수행했습니다. 원인은 Pages 소스가 `Deploy from a branch (main)`으로 설정되어 GitHub Actions 테스트 결과와 분리되어 있기 때문입니다.

### 4.2 본 브랜치에서 구축한 배포 차단 구조
- 신규 워크플로 [`.github/workflows/pages-gated-deploy.yml`](../.github/workflows/pages-gated-deploy.yml) 추가:
  - `verify` 잡에서 **7종 자동 게이트**(`check-release`, `check-preview`, `check-feedback-translation`, `check-pwa`, `check-account-sync`, `check-security-integrity`, `check-content-quality` + `release.json ↔ index.html` 빌드 일치 검사)를 순차 실행.
  - `deploy` 잡은 `needs: verify`로 연결되어 **단 하나의 테스트라도 실패하면 `actions/deploy-pages` 실행이 원천 차단**됩니다.
  - 기존 브랜치 기반 Pages 배포와 충돌하지 않도록 현재는 `workflow_dispatch`로 안전하게 배치했으며, 관리자 활성화 3단계만으로 즉시 전환 가능합니다:
    1. GitHub `Settings → Pages → Source`를 **GitHub Actions**로 변경
    2. GitHub `Settings → Branches → main` 보호 규칙에서 필수 상태 체크 활성화
    3. `.github/workflows/pages-gated-deploy.yml`의 `push: branches: [main]` 주석 해제
- **배포 실패 시 복구 절차(Runbook)**:
  1. `git revert <문제 커밋 SHA>`로 안전 복구 커밋 생성(강제 푸시 금지).
  2. 롤백 커밋에서 `release.json` `build` 번호를 반드시 단조 증가시키고 `sw.js` `CACHE` 버전을 `v+1`로 올려 이미 구버전/오염 캐시를 받은 PWA 클라이언트가 새 버전으로 안전 전환되도록 보장.

---

## 5. 성능 (Core Web Vitals) 및 호환성 감사

### 5.1 Core Web Vitals 실측 (실운영 `2d70a76` vs 안정화 PR `e214d49`)

| 지표 | 실운영 Mobile | 실운영 Desktop | 안정화 PR (`e214d49`) Desktop | Google CWV 기준 |
|---|---:|---:|---:|---|
| **Lighthouse Performance** | **99** | **77** | **100 (+23)** | 90+ (Good) |
| **FCP** | `1.3 s` | `0.3 s` | `0.3 s` | ≤ 1.8 s |
| **LCP** | `2.0 s` | `0.4 s` | `0.5 s` | ≤ 2.5 s |
| **TBT (INP 대리)** | `80 ms` | `0 ms` | `0 ms` | ≤ 200 ms |
| **CLS** | **`0`** | **`0.73` (Poor)** | **`0.048` (-93.4%, Good)** | ≤ 0.10 |
| **TTFB** | `220 ms` | `10 ms` | — | ≤ 800 ms |
| **전송 크기 (Brotli / gzip)** | `191 KiB` | `191 KiB` | `216 KiB` *(로컬 gzip)* | 경량 |
| **WCAG 2.5.3 `label-content-name-mismatch`** | 4건 위반 | 4건 위반 | **0건 위반** | 0건 |
| **Slow 3G (`50KB/s, 400ms`) 로드** | `2,204 ms` (PASS) | — | — | 정상 로드 |
| **SW 초기 프리캐시 용량** | `2,509.8 KB` *(v1 포함)* | `2,509.8 KB` | **`1,863.5 KB` (-25.8%)** | 최적화 |

### 5.2 기기·브라우저 호환성 요약
- **검증 완료 (PASS)**: macOS Chrome 159 (`1280×800`), 모바일 에뮬레이션 (`320×568`, `390×844`, `412×915`), 가로 모드 (`844×390`), Dark/Light 모드, Slow 3G, 오프라인/재연결, Standalone 숨김 로직.
- **미검증 (`NOT_VERIFIED`)**: Windows Chrome/Edge 실기기, Android Chrome 실기기, iPhone/iPad Safari 실기기, macOS Safari, Samsung Internet 실기기.

---

## 6. 자동화 테스트 강화 산출물 (본 브랜치 추가 파일)

| 파일 | 역할 | 실행 결과 (`969239f`) |
|---|---|---|
| [`tests/e2e-user-journey.mjs`](../tests/e2e-user-journey.mjs) | 13단계 실사용자 시나리오 Chrome CDP E2E (접속→설치→D-Day→레슨→번역→단어장→문제→오답삭제→모의고사→분석→백업→Slow 3G/오프라인→반응형/테마) | **PASS (exit 0)** + `STAB-001` 자동 탐지 확인 |
| [`tools/check-security-integrity.mjs`](../tools/check-security-integrity.mjs) | XSS·프로토타입 오염·비밀키 스캔·Feedback/Translate Worker CORS/Rate-Limit/Timed 차단·데이터 격리 자동 회귀 | **PASS (exit 0)** |
| [`tools/check-content-quality.mjs`](../tools/check-content-quality.mjs) | 30레슨·200연습·110모의고사·11코드문항·출제비율·API 명칭·중복·자산 자동 회귀 | **PASS (exit 0)** |
| [`.github/workflows/pages-gated-deploy.yml`](../.github/workflows/pages-gated-deploy.yml) | 7종 게이트 통과 시에만 GitHub Pages 배포를 허용하는 차단형 CD 파이프라인 | YAML 구성 완료 (관리자 Pages Source 전환 시 활성화) |

---

## 7. 발견된 오류 목록 (P0~P3), 출시 판정 및 통합 로드맵

### 7.1 잔여 결함 및 대응 PR 매핑 (운영 `969239f` 기준)

| ID | 심각도 | 결함 내용 | 현재 상태 / 해결 위치 |
|---|---|---|---|
| **STAB-001** | **P0** | 코드 스니펫 포함 11문항(`associate-v2`, Phase 4 기준 41문항) DOM 미표시 | **수정 코드 준비 완료** — PR `qa/pre-release-full-qa-20261212` (`e214d49`) |
| **DEP-002** | **P1** | CI 실패 시 GitHub Pages 운영 배포 미차단 | **워크플로 추가 완료** — 본 브랜치 `.github/workflows/pages-gated-deploy.yml` (관리자 Pages Source 전환 필요) |
| **PERF-001** | **P1** | Desktop Lighthouse CLS `0.73` (성능 `77`) | **수정 코드 준비 완료** — PR `qa/pre-release-full-qa-20261212` (`e214d49`, CLS `0.048` / 성능 `100` 입증) |
| **REC-001** | **P1** | 앱 완전 종료 후 재실행 시 마지막 학습 위치·스크롤 초기화 | **수정 코드 준비 완료** — PR `qa/pre-release-full-qa-20261212` (`e214d49`) |
| **UI-002** | **P1** | 모바일 하단 선택 시 번역 툴바가 선택 텍스트를 가림 | **수정 코드 준비 완료** — PR `qa/pre-release-full-qa-20261212` (`e214d49`) |
| **TR-001** | **P1** | 번역 Worker 기술 문장 내 간헐적 한자(CJK) 혼입 | **수정 코드 준비 완료** — PR `fix/backend-translate-cjk-guard-20261212` (`1f85a2d`, Worker 재배포 필요) |
| **SEC-001** | **P2** | GitHub Pages 응답에 `CSP`/`HSTS`/`Referrer-Policy` 헤더 미설정 | `<meta>` CSP/Referrer-Policy 추가 또는 Cloudflare Proxy 적용 권장 |
| **SW-PERF-001 / STAB-002 / UI-001 / A11Y-001** | **P2/P3** | SW v1 `646.3 KB` 불필요 선캐시, 라이트 모드 설치 아이콘, 44px 미만 링크, WCAG 2.5.3 `label-content-name-mismatch` 4건 | **수정 코드 준비 완료** — PR `qa/pre-release-full-qa-20261212` (`e214d49`) |
| **CONT-001** | **P2** | 교육 콘텐츠 52건 기술 표현·번역·오답 해설 정밀 개선 | **수정 코드 준비 완료** — PR `qa/content-full-audit-20261212` (`5cf3604`) |

### 7.2 정식 출시 가능 여부 및 남은 위험
- **판정**: **HOLD (P0 해소 및 PR 통합 전) → 조건부 정식 출시 가능 (GO upon PR Consolidation)**
- **정식 출시 전 필수 실행 순서**:
  1. **P0/P1 앱 안정화 반영**: `qa/pre-release-full-qa-20261212` (`e214d49`)의 `STAB-001`, `PERF-001`, `REC-001`, `UI-002`, `SW-PERF-001`, `STAB-002`, `UI-001`, `A11Y-001`을 최신 `main`(`969239f`)에 리베이스/통합 병합.
  2. **백엔드·콘텐츠 PR 통합**: `fix/backend-translate-cjk-guard-20261212` (`1f85a2d`) 병합 + Translate Worker 재배포, `qa/content-full-audit-20261212` (`5cf3604`) 검토·병합, 관리자 Gmail(`acestark.zip@gmail.com`) 피드백 실수신 확인.
  3. **배포 차단 활성화**: 본 브랜치(`qa/production-quality-audit-20261212`) 병합 후 GitHub Pages Source를 `GitHub Actions`로 전환하고 `main` 브랜치 보호 규칙 적용.
  4. **실기기 스모크 마감**: Android Chrome, iPhone Safari, Samsung Internet 실기기에서 설치·터치 드래그 번역·오프라인·업데이트 전환 10분 최종 확인.
