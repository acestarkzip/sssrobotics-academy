# S급로봇연구소 아카데미 — 백엔드 실동작 검증 보고서

- **검증 일시**: 2026-12-12 07:35 KST
- **담당**: Antigravity (DevOps, Backend & QA Engineer)
- **검증 대상 서버**:
  - 피드백 서버: `https://sss-academy-feedback.acestark-zip.workers.dev/feedback`
  - 번역 서버: `https://sss-academy-translate.acestark-zip.workers.dev/translate`
- **대조 프런트엔드 PR**: GitHub PR `#35` (`fix/feedback-translation-ui-20261212`, 커밋 `05a67ad`)
- **백엔드 오류 수정 PR 브랜치**: `fix/backend-translate-cjk-guard-20261212` (`index.html`, `cloud-config.js` 미수정)

---

## 1. TASK 01 — 관리자 피드백 서버 실동작 검증

### 1.1 실제 HTTP 응답 코드 검증 결과
| 테스트 시나리오 | 메서드/경로 | Origin | 실제 HTTP | 지연(ms) | 응답 본문 | 판정 |
|---|---|---|---|---|---|---|
| `/health` 미지원 확인 | `GET /health` | — | **404** | 321 | `{"ok":false}` | **PASS (정상 설계)** |
| 비인가 오리진 차단 | `POST /feedback` | `https://evil.example` | **403** | 161 | `{"ok":false}` | **PASS** |
| Origin 헤더 누락 차단 | `POST /feedback` | *(없음)* | **403** | 70 | `{"ok":false}` | **PASS** |
| CORS Preflight | `OPTIONS /feedback` | `https://academy.sssrobotics.com` | **204** | 72 | *(empty, `ACAO`·`Vary: Origin`)* | **PASS** |
| 잘못된 HTTP 메서드 | `GET /feedback` | `https://academy.sssrobotics.com` | **405** | 49 | `{"ok":false}` | **PASS** |
| 잘못된 Content-Type | `POST /feedback` (`text/plain`) | `https://academy.sssrobotics.com` | **415** | 72 | `{"ok":false}` | **PASS** |
| **실제 테스트 이메일 발송 #1** | `POST /feedback` | `https://academy.sssrobotics.com` | **200** | 431 | `{"ok":true}` | **PASS (Resend 수락)** |
| **동일 `requestId` 중복 재전송 #2** | `POST /feedback` | `https://academy.sssrobotics.com` | **200** | 306 | `{"ok":true}` | **PASS (Idempotency)** |
| 유효성 검증 오류 (`message: "x"`) | `POST /feedback` | `https://academy.sssrobotics.com` | **400** | 72 | `{"ok":false}` | **PASS** |
| 본문 용량 초과 (`>14,000B`) | `POST /feedback` | `https://academy.sssrobotics.com` | **413** | 54 | `{"ok":false}` | **PASS** |
| 동일 `requestId` + 변조 본문 재전송 | `POST /feedback` | `https://academy.sssrobotics.com` | **502** | 302 | `{"ok":false}` | **PASS (Resend 409 충돌 차단)** |
| **IP Rate Limit (`4회/60초`) 초과** | `POST /feedback` (연속 6회째) | `https://academy.sssrobotics.com` | **429** | 55 | `{"ok":false}` | **PASS (실서버 429 확인)** |

### 1.2 Resend 발송 기록 및 관리자 Gmail 수신 확인
- **발송 테스트 Request ID**: `944c5d23-feb1-4911-8155-0bc2c4c6bde7`
- **테스트 표기**: 본문 최상단에 `[백엔드 실동작 검증 테스트 이메일]` 명시, 카테고리 `기타 의견` (메일 제목: `[아카데미 피드백] 기타 의견`)
- **Resend API 응답 확인**: `backend/feedback/worker.mjs`는 Resend 응답이 `2xx`이고 유효한 문자열 `sent.id`를 반환할 때만 `200 {"ok":true}`를 반환합니다. 실제 1차 요청에서 `200 {"ok":true}` (`431 ms`), 동일 `requestId` 2차 재시도에서 `200 {"ok":true}` (`306 ms`), 동일 `requestId` 변조 본문에서 `502` (Resend Idempotency-Key 충돌 거절)를 확인하여 **Resend API 실발송 및 중복 방지 정상 동작**이 검증되었습니다.
- **관리자 Gmail 수신 여부**: **관리자 확인 대기 (PENDING_ADMIN_CONFIRMATION)** — 관리자 Gmail 수신함에서 Request ID `944c5d23-feb1-4911-8155-0bc2c4c6bde7` 테스트 메일 1통만(중복 없음) 도착했는지 확인 후 최종 완료 처리합니다.
- **참고 (Cloudflare Secret 확인)**: `wrangler secret list` 기준 `RESEND_API_KEY`는 Secret(`secret_text`), `FEEDBACK_FROM`과 `FEEDBACK_TO`는 Cloudflare 대시보드 환경 변수로 정상 주입되어 런타임 `200` 동작을 확인했습니다. (비밀키 값은 일체 조회/출력하지 않음)

---

## 2. TASK 02 — AI 번역 서버 실동작 검증

### 2.1 실제 HTTP 응답 코드 및 번역 품질 결과
| 테스트 시나리오 | 실제 HTTP | 지연(ms) | Provider / Model | 실제 번역 결과 | 판정 |
|---|---|---|---|---|---|
| `GET /health` | **200** | 169 | `glossary:true, workersAi:true, deepl:false` | — | **PASS** |
| 비인가 오리진 (`evil.example`) | **403** | 69 | `error: forbidden_origin` | — | **PASS** |
| CORS Preflight (`OPTIONS`) | **204** | 276 | `ACAO: academy.sssrobotics.com` | — | **PASS** |
| **모의고사 중 번역 차단 (`timed: true`)** | **403** | 69 | `error: timed_exam_blocked` | — | **PASS** |
| 비영어 입력 (`"12345"`) | **400** | 50 | `error: invalid_input` | — | **PASS** |
| 500자 초과 (`501자`) | **400** | 67 | `error: invalid_input` | — | **PASS** |
| 본문 크기 초과 (`>4,096B`) | **413** | 70 | `error: payload_too_large` | — | **PASS** |
| **OpenUSD 전문 용어** (`"Composition Arc"`) | **200** | **76** | `glossary` / `openusd-glossary-v1` | `컴포지션 아크(Composition Arc)` | **PASS** |
| **OpenUSD 기술 문장** (`mode: technical`) | **200** | **1,547** | `workers-ai` / `llama-3.3-70b-instruct-fp8-fast` | `OpenUSD에서 페이로드(Payload)는 스테이지(Stage)에서 무거운 프림(Prim) 계층 구조를 편집을 파괴하지 않고 지연 로딩할 수 있게 해주는 컴포지션 아크(Composition Arc)입니다.` | **PASS** |
| **일반 영어 문장** (`mode: technical`) | **200** | **2,150** | `workers-ai` / `llama-3.3-70b-instruct-fp8-fast` | `최종 실습 시험을 보기 전 언제든지 북마크한 질문과 잘못된 답변을 확인할 수 있습니다.` | **PASS** |
| **긴 문장 (460자)** (`mode: technical`) | **200** | **3,686** | `workers-ai` / `llama-3.3-70b-instruct-fp8-fast` | *(전문 정상 번역되었으나 `디스크上的` 한자 2글자 혼입 발견 → **`TR-001` 수정 PR 제출**)* | **BUG 발견 (`TR-001`)** |
| **Workers AI 대체 번역 (`mode: fast`)** | **200** | **7,164** | `workers-ai` / `@cf/meta/m2m100-1.2b` | `VariantSet는 실행 시간에 Prim의 여러 표현 사이를 전환할 수 있습니다.` | **PASS** |
| **Cloudflare Edge Cache HIT** | **200** | **55** | `cached: true` | *(일반 영어 문장 캐시 즉시 반환)* | **PASS** |

- **타임아웃 검증**: PR `#35` 클라이언트 타임아웃 `12,000 ms` 대비 실측 최대 지연 `3,686 ms` (긴 문장 460자), `7,164 ms` (`fast` NMT), 캐시 `55 ms`로 모두 안정적으로 통과.
- **요청 제한(Rate Limit) 주의 사항**: Cloudflare Workers `ratelimits` 바인딩은 PoP 내 서버 인스턴스별 근사 카운터(eventual/per-machine)로 동작합니다. 단위 테스트에서 `429`(`rate_limited_ip`, `rate_limited_global`) 정상 동작을 확인했으나, 다중 인스턴스 PoP에서는 `limit: 15/60초`가 인스턴스 수만큼 분산 허용될 수 있으므로 정식 출시 전 커스텀 도메인 WAF Rate Limiting 규칙 병행을 권장합니다.

### 2.2 무료 사용량 및 예상 비용 (Cloudflare Workers Free 기준)
- **Workers 요청**: 무료 **일 100,000건** (베타 학습자 100명 × 일 20건 = 일 2,000건 → **무료 한도의 2%**)
- **Workers AI 할당량**: 무료 **일 10,000 Neurons**
  - OpenUSD 용어집 일치(`glossary`): **0 Neurons**
  - Cloudflare Edge Cache HIT(24시간 TTL, 동일 문제/레슨 문장 재사용): **0 Neurons**
  - 캐시 미스 시 `Llama-3.3-70B-FP8-Fast` 1건(입력 ~250토큰 / 출력 ~150토큰): 약 **15~25 Neurons** → **순수 신규 문장 기준 일 400~650건 무료** (캐시 적중률 70% 가정 시 일 1,300~2,100건 **\$0**)
- **예상 운영 비용**: 베타테스트 및 초기 운영 **월 \$0** (유료 전환 및 외부 과금 없음).

### 2.3 Technical Lead 전달용 번역 API 규격
- **Endpoint**: `POST https://sss-academy-translate.acestark-zip.workers.dev/translate`
- **Health Check**: `GET https://sss-academy-translate.acestark-zip.workers.dev/health`
- **Required Headers**:
  - `Origin: https://academy.sssrobotics.com` (브라우저 자동 전송, 타 오리진 `403`)
  - `Content-Type: application/json` (미일치 `415`)
- **Request JSON**:
  ```json
  {
    "text": "In OpenUSD, a Payload enables deferred loading.",
    "source": "en",
    "target": "ko",
    "mode": "technical",
    "context": "optional topic hint (<=120 chars)"
  }
  ```
  - 제약: `text` 1~500자(영문자 1자 이상 필수), 전체 본문 `<= 4,096 bytes`, `timed: true` 전송 시 `403` 차단.
- **Success Response (`200 OK`)**:
  ```json
  {
    "ok": true,
    "translation": "한국어 번역 결과",
    "provider": "glossary | workers-ai | deepl",
    "model": "openusd-glossary-v1 | @cf/meta/llama-3.3-70b-instruct-fp8-fast | @cf/meta/m2m100-1.2b",
    "matchedTerms": [{ "term": "payload", "ko": "페이로드(Payload)" }],
    "cached": false
  }
  ```
- **Error Responses**: `400` (`invalid_input`/`invalid_json`), `403` (`forbidden_origin`/`timed_exam_blocked`), `405`, `413` (`payload_too_large`), `415`, `429` (`rate_limited_ip`/`rate_limited_global`), `502` (`translation_failed`), `503`.

---

## 3. TASK 03 — 자동 테스트 및 PR `#35` 규격 대조 결과

### 3.1 PR `#35` 프런트엔드 연동 규격 vs 백엔드 서버 규격 대조
| 항목 | PR `#35` (`05a67ad`) 프런트엔드 | 백엔드 서버 | 일치 여부 |
|---|---|---|---|
| 피드백 URL | `https://sss-academy-feedback.acestark-zip.workers.dev/feedback` | `/feedback` | **일치** |
| 피드백 요청/응답 | `{category,message,reply,version,requestId}` → `200 {ok:true}` / `429` | 동일 규격 | **일치** |
| 번역 URL | `https://sss-academy-translate.acestark-zip.workers.dev/translate` | `/translate` | **일치** |
| 번역 요청 | `{text, source:'en', target:'ko', mode:'technical'}` (500자, 12초 타임아웃) | 동일 규격 | **일치** |
| 번역 응답 | `200 {ok:true, translation:"..."}` / `429` (non-JSON 대응 포함) | 동일 규격 | **일치** |
| 모의고사 차단 | 클라이언트 `bankRun?.timed` 선차단 | 서버 `timed:true` `403` 이중 차단 | **일치** |

> **Technical Lead 참고 메모 (프런트엔드 선택 개선)**: PR `#35`의 `showSelectedWord()`에서 내장 번역기 미지원 브라우저(iPhone Safari/Android Chrome)일 때 버튼은 활성화되어 서버 번역이 동작하지만, 초기 안내 문구가 `translationError({message:'unsupported'})`로 표시됩니다. `translateEndpoint()`가 설정된 경우 초기 안내 문구만 `"서버 AI 번역으로 선택한 영어를 번역할 수 있습니다."` 등으로 다듬으면 모바일 UX가 더 명확해집니다. (`index.html` 미수정)

### 3.2 발견된 백엔드 오류 및 수정 PR (`fix/backend-translate-cjk-guard-20261212`)
- **`TR-001` (Medium)**: 460자 긴 문장 번역 시 `Llama-3.3-70B` 출력에 중국어 한자(`디스크上的`)가 혼입됨 + `Payloads`/`References` 복수형이 용어집에 미매칭.
- **수정 내용 (`backend/translate/worker.mjs`, `backend/translate/glossary.mjs`, `tests/translate-worker.test.mjs`)**:
  1. 시스템 프롬프트에 순수 한글+영어 식별자 전용(한자·일본어 절대 금지) 규칙 추가 및 `max_tokens` `320 → 512` 상향.
  2. 출력에 비한글 CJK 문자(`/[\u3040-\u30ff\u4e00-\u9fff]/`) 감지 시 자동 폴백(`llm_cjk_leak`) 가드 및 캐시 키 버전 `/v4/` 상향.
  3. OpenUSD 용어집에 `payloads`, `references` 복수형 추가 및 회귀 테스트 추가.
- **회귀 테스트 실행 결과**: `check-release`, `check-preview`, `check-pwa`, `check-account-sync`, `tests/feedback-worker.test.mjs` (14/14), `tests/translate-worker.test.mjs` (10/10) **전원 PASS**.
