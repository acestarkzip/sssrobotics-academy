# S급로봇연구소 아카데미 — 백엔드 최종 QA 보고서 (PR #35 통합 대조)

- **검증 일시**: 2026-12-12 07:47 KST
- **담당**: Antigravity (DevOps, Backend & QA Engineer)
- **대조 프런트엔드 PR**: GPT PR `#35` (`fix/feedback-translation-ui-20261212`, 최신 커밋 `13b3511` — 미수정, 임시 read-only worktree 검증)
- **기준 운영 커밋**: `origin/main` `90d9827` (`beta-v0.9.11-2026.12.11`)
- **백엔드 수정·최종 QA 브랜치**: `qa/backend-final-qa-20261212` (`TR-001` 백엔드 수정 `1f85a2d` 포함, `index.html`·`cloud-config.js`·PR `#35` 일체 미수정)

---

## 1. 관리자 피드백 최종 QA (`sss-academy-feedback`)
대상: `https://sss-academy-feedback.acestark-zip.workers.dev/feedback`

| 항목 | 검증 내용 | 실측 결과 | 판정 |
|---|---|---|---|
| 실제 서비스 Origin CORS | `OPTIONS /feedback` (`Origin: https://academy.sssrobotics.com`) | `204` (`218 ms`, `ACAO: https://academy.sssrobotics.com`, `Vary: Origin`) | **PASS** |
| 비인가 Origin 차단 | `POST /feedback` (`Origin: https://untrusted.example` / 누락) | `403 {"ok":false}` (`146 ms` / `70 ms`) | **PASS** |
| 테스트 이메일 실발송 (Resend) | `POST /feedback` (`requestId: 39118901-78d5-4293-a83a-d7d183fc4b8f`, `[최종 QA 검증 테스트 이메일]`) | **`200 {"ok":true}`** (`435 ms`, Resend `2xx` + 유효 `sent.id` 수락 확인) | **PASS (서버 발송)** |
| 중복 발송 방지 (`Idempotency-Key`) | 동일 `requestId` + 동일 본문 재전송 / 동일 `requestId` + 변조 본문 재전송 | 동일 본문 **`200`** (`359 ms`, 중복 발송 방지) / 변조 본문 **`502`** (Resend `409` 충돌 차단) | **PASS** |
| 요청 제한 (Rate Limit) | IP당 `4회/60초` 초과 요청 (실서버 + 단위 테스트) | 실서버 연속 6회째 **`429`** (`55 ms`), 단위 테스트 IP/Global `429` 통과 | **PASS** |
| 입력 검증 및 서버 오류 처리 | 짧은 본문 `400`, 본문 초과 `413`, `text/plain` `415`, `GET` `405`, Resend `500`/네트워크 오류 → `502`, PR `#35` non-JSON `429` 처리 | 전 항목 기대 상태 코드 반환 및 실패 시 입력 내용 유지 확인 | **PASS** |
| **관리자 Gmail 실도착 확인** | Request ID `39118901-78d5-4293-a83a-d7d183fc4b8f` (및 이전 `944c5d23-feb1-4911-8155-0bc2c4c6bde7`) | **수신자(관리자) 확인 요청 중** — 각 1통씩(중복 없음) 수신 여부 확인 필요 | **PENDING (수신자 확인)** |

---

## 2. AI 번역기 최종 QA (`sss-academy-translate`)
대상: `https://sss-academy-translate.acestark-zip.workers.dev/translate`

| 항목 | 검증 내용 | 실측 결과 | 판정 |
|---|---|---|---|
| OpenUSD 용어집 즉시 응답 | `"LayerStack"` (`mode: technical`) | **`200`** (`64 ms`, `glossary`) → `레이어스택(LayerStack)` | **PASS** |
| OpenUSD 전문 문장 번역 | `"SubLayers combine multiple USD files into a single LayerStack evaluated in strongest-to-weakest order."` | **`200`** (`1,138 ms`, `llama-3.3-70b-instruct-fp8-fast`) → `서브레이어(SubLayers)는 여러 USD 파일을 하나의 레이어스택(LayerStack)으로 결합하여 가장 강한 순서에서 가장 약한 순서로 평가합니다.` | **PASS** |
| 일반 영어 문장 번역 | `"Please check your internet connection and try again after a moment."` | **`200`** (`701 ms`, `llama-3.3-70b-instruct-fp8-fast`) → `인터넷 연결을 확인하고 잠시 후에 다시 시도하세요.` | **PASS** |
| Workers AI 대체/폴백 번역 | `mode: fast` (`@cf/meta/m2m100-1.2b`) + LLM 실패 시 자동 폴백 | 실서버 **`200`** (`1,637 ms`), 단위 테스트 LLM→M2M100 폴백 통과 | **PASS** |
| Edge Cache HIT & 응답 지연 | 동일 문장 재요청 + PR `#35` 12초 클라이언트 타임아웃 대조 | Cache HIT **`55 ms`** (`cached: true`), 긴 문장(460자) `3,686 ms` (< 12,000 ms) | **PASS** |
| 실전 모의고사 번역 차단 | 프런트엔드 `bankRun.timed = true` + 서버 `timed: true` | 프런트엔드 **0회 fetch(`timed` 예외)** + 서버 **`403 timed_exam_blocked`** 이중 차단 | **PASS** |
| 번역 실패·오류·요청 제한 | 비인가 Origin `403`, 비영어/501자 `400`, `>4KB` `413`, IP/Global Rate Limit `429` | 단위 테스트 전 항목 PASS (참고: Cloudflare Workers `ratelimits`는 PoP 머신별 근사 제한) | **PASS (참고 사항 있음)** |
| 긴 문장 비한글 CJK 혼입 (`TR-001`) | 460자 긴 문장에서 `디스크上的` 한자 혼입 검출 | **`TR-001` 수정 완료 (`1f85a2d`)**: 순수 한글 전용 프롬프트 + `max_tokens: 512` + CJK 감지 자동 폴백 + 복수형 용어집 추가 (재배포 대기) | **FIXED (배포 대기)** |

### 예상 운영 비용 및 무료 사용 한도
- **Cloudflare Workers Free**: 일 **100,000 요청 무료** (베타 100명 × 일 20회 = 2% 사용).
- **Cloudflare Workers AI Free**: 일 **10,000 Neurons 무료**.
  - 용어집 일치(`glossary`) 및 Edge Cache HIT(24h TTL): **0 Neurons**.
  - 신규 문장 1건(`Llama-3.3-70B-FP8-Fast`): 약 15~25 Neurons → 순수 신규 일 400~650건 / 캐시 적중률 70% 기준 **일 1,300~2,100건 무료(\$0)**.
- **Resend Free**: 월 **3,000통 / 일 100통 무료(\$0)**.
- **결론**: 베타 및 초기 운영 예상 비용 **월 \$0**.

---

## 3. 통합 안정성 QA (PR `#35` `13b3511` ↔ 백엔드)

### 3.1 API 규격 일치 여부
- **피드백 API**: URL, `POST`, `Content-Type: application/json`, `credentials: 'omit'`, 요청 필드(`category`, `message`, `reply`, `version`, `requestId`), 응답(`200 {ok:true}`, `429` non-JSON 포함) **100% 일치**.
- **번역 API**: URL, `POST`, `credentials: 'omit'`, 요청 필드(`text`, `source: 'en'`, `target: 'ko'`, `mode: 'technical'`), 응답(`200 {ok:true, translation}`), `429` 처리, 모의고사 이중 차단 **100% 일치**.

### 3.2 모바일 및 PWA 환경 통합 검증 (Chrome 159 CDP · read-only PR `#35` worktree)
- **`390×844` / `320×568` 모바일 레이아웃**: 홈·설정(피드백 펼침)·단어장 가로 오버플로우 **0건**, 피드백 `<summary>` 중앙 정렬·번호형 작성 안내(1/2/3)·전송 버튼 활성화 확인.
- **Standalone PWA 모드(`navigator.standalone = true`)**: 설정 내 설치 안내 카드(`#settingsInstallCard`) 숨김 정상.
- **미지원 브라우저(iPhone Safari/Android Chrome 시뮬레이션, `Translator` 제거)**: 초기 안내 `"번역하기를 누르면 동의 후 서버 번역을 요청합니다."` → 동의 `confirm` 확인 후 서버 번역 호출 → `"서버 AI 번역 · 기계 번역 결과"` 정상 표시, 콘솔 오류 **0건**.
- *(실기기 미검증 구분)*: 실제 물리 iPhone/Android/Windows 단말 테스트는 **`NOT_VERIFIED`**.

### 3.3 서비스 워커 캐시로 인한 구버전 문제 확인 (`SW-001` — High!)
- **발견 사항**: PR `#35` (`13b3511`)는 `index.html`과 `cloud-config.js`를 수정했으나 **`sw.js` (`sss-academy-v28`)와 `release.json` (`beta-2026.12.11.14` / `beta-v0.9.11-2026.12.11`)을 갱신하지 않았습니다**.
- **실제 영향 (Chrome CDP 재현 확인)**:
  1. `AcademyPWA.check()` 실행 시 **`"최신 화면이 적용되어 있습니다. (beta-v0.9.11-2026.12.11)"`** 를 출력하여 기존 설치 PWA 사용자에게 **새 버전 업데이트 배너가 표시되지 않습니다**.
  2. `sw.js` 바이트 변경이 없어 브라우저의 Service Worker `updatefound` 갱신 주기가 동작하지 않으며, GitHub Pages HTTP 캐시(10분 `max-age=600`)와 맞물려 배포 직후 일부 사용자가 구버전 `cloud-config.js`(빈 엔드포인트)를 잠시 받을 위험이 있습니다.
- **권장 조치 (Technical Lead / PR `#35` 측)**: PR `#35` 병합 전 `sw.js` → `sss-academy-v29`, `release.json` 및 `index.html`의 `ACADEMY_BUILD`/`ACADEMY_VERSION`을 `beta-2026.12.12.01` / `beta-v0.9.12-2026.12.12`로 상향 필요.

### 3.4 개인정보 및 보안 취약점 검토
- **비밀키·개인정보 노출**: PR `#35` `cloud-config.js`·`index.html` 및 백엔드 전 파일 스캔 → API 키·관리자 이메일 노출 **0건**, `account-sync` 안전 비활성(`enabled: false`).
- **전송 동의 및 프라이버시**: 피드백 전송 동의 체크박스 필수 + 비밀번호/학습 기록 미입력 안내, 서버 번역 전 `window.confirm` 명시적 동의, `credentials: 'omit'`, `redirect: 'error'` 모두 정상.
- **XSS·프로토타입 오염·저장 공간 부족(`QuotaExceededError`)**: `tests/security-data-safety.test.mjs` 전원 통과.

### 3.5 기타 잔여 결함 확인
- **`STAB-001` (Critical · 기존 미해결)**: PR `#35` (`13b3511`)에서도 v2 문제은행의 코드 포함 11개 문항(`q.code`) 렌더링 로직은 아직 미반영 상태입니다 *(별도 프런트엔드 제안 브랜치 `feature/beta-0-9-9-qa-stabilization`에 수정 대기 중)*.

---

## 4. 자동화 테스트 실행 결과 (전원 PASS)
- `tools/check-release.mjs` / `check-preview.mjs` / `check-pwa.mjs` / `check-account-sync.mjs`: **30/30 PASS**
- `tests/feedback-worker.test.mjs`: **14/14 PASS**
- `tests/translate-worker.test.mjs` (`TR-001` 회귀 포함): **10/10 PASS**
- `tests/security-data-safety.test.mjs`: **PASS**
- `tests/pr35-backend-integration.test.mjs`: **PASS**

---

## 5. 운영 배포 전 남은 작업 (체크리스트)
1. **[관리자 확인]** Gmail 수신함에서 테스트 메일(`requestId: 39118901-78d5-4293-a83a-d7d183fc4b8f`) 1통 정상 도착(중복 없음) 확인.
2. **[Technical Lead · PR `#35` 필수 보완]** `SW-001` 해소를 위해 PR `#35`에 `sw.js`(`sss-academy-v29`) + `release.json`/`ACADEMY_BUILD` 버전 상향 반영 후 병합.
3. **[백엔드 배포 승인]** `TR-001`(긴 문장 한자 혼입 차단 + `max_tokens: 512`) PR 검토·승인 후 `sss-academy-translate` Worker 재배포.
4. **[Critical 프런트엔드 보완 권장]** 코드 포함 11개 문항(`STAB-001`) 렌더링 수정 반영.
5. **[공개 확대 전 권장]** 번역 API 커스텀 도메인 WAF Rate Limiting 규칙 추가 및 물리 iPhone/Android 실기기 최종 확인.
