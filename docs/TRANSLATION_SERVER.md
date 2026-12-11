# S급로봇연구소 아카데미 — 범용 영한 번역 서버 (`backend/translate`)

브라우저 내장 `Translator` API(Desktop Chrome 138+ 한정)를 지원하지 않는 기기(**iPhone Safari, Android Chrome, Mac Safari, Firefox, 구형 Edge/Chrome**)에서 **외부 번역 사이트로 이동하지 않고** 앱 내부에서 OpenUSD 기술 영어를 한국어로 번역하기 위한 독립 Cloudflare Worker 모듈입니다.

---

## 1. 아키텍처 개요 (3단계 계층)

1. **1단계 — 아카데미 사전 & OpenUSD 용어집 (`glossary.mjs`, `0 ms`, `\$0`)**
   - 60개 핵심 OpenUSD/로보틱스 전문 용어 정확 일치 시 즉시 반환 (AI 호출 0회).
2. **2단계 — Cloudflare Edge Cache (`caches.default`, `~100~120 ms`, `\$0`)**
   - 정규화된 `(mode, text, context)`의 SHA-256 키로 24시간 에지 캐시 저장. 동일 문장 재요청 시 AI 할당량 0 소모.
3. **3단계 — 서버형 번역 파이프라인 (`worker.mjs`)**
   - **기본 엔진(추가 가입/비용 0원)**: Cloudflare Workers AI **`@cf/meta/llama-3.3-70b-instruct-fp8-fast`** + 매칭된 OpenUSD 용어 힌트 자동 주입 → 실패 시 `@cf/meta/llama-3.1-8b-instruct-fast` → `@cf/meta/m2m100-1.2b` 순차 폴백.
   - **선택 업그레이드**: 관리자 승인 후 `DEEPL_API_KEY` 시크릿 등록 시 DeepL API Free(월 50만 자 무료) 자동 연동.

---

## 2. 모델·API·기기 내 방식 종합 비교 (실측 벤치마크 포함)

테스트 문장: `"A composition arc combines scene description layers into a single stage."`

| 방식 / 모델 | 실측 번역 결과 | 실측 지연시간 | 기기 호환성 | 추가 용량 | 월 비용 (베타) | 평가 |
|---|---|---|---|---|---|---|
| **Chrome 내장 `Translator` API** (Mac Chrome 159 실측) | `"컴포지션 호는 장면 설명 레이어를 단일 스테이지로 결합합니다."` | 다운로드 16.0초 후 ~30ms | Desktop Chrome 138+ 한정 (**iOS/Android 미지원**) | 브라우저 모델 ~50–100 MB | **\$0** | 오프라인 우수하나 전문 용어 오역(`arc→호`) 및 모바일 미지원 |
| **Workers AI `@cf/meta/llama-3.3-70b-instruct-fp8-fast` + OpenUSD 용어집** (실측) | `"컴포지션 아크(Composition Arc)는 장면 기술 레이어들을 하나의 스테이지(Stage)로 결합합니다."` | Warm **1.0~1.3초** / Edge Cache **117ms** | **PC·Android·iPhone 100%** | **0 KB** | **\$0** (일 10,000 Neurons 무료) | **기술 영어·OpenUSD 용어 정확도 최상, 외부 키 불필요** |
| **Workers AI `@cf/meta/llama-3.1-8b-instruct-fast`** (실측) | `"컴포지션 아크는 스테이지에 시네마 데스크립션 레이어를 하나로 합친다."` | 550~970ms | PC·Android·iPhone 100% | 0 KB | \$0 | 빠르나 한국어 환각(`scene→시네마`) 발생 → 폴백 전용 |
| **Workers AI `@cf/meta/m2m100-1.2b`** (오픈소스 NMT, 실측) | `"컴포지션 아크는 장면 설명 계층을 하나의 단계로 결합합니다."` *(원문 에코 후처리 필요)* | 2.0~10.3초 | PC·Android·iPhone 100% | 0 KB | \$0 | 지연 편차 크고 `stage→단계` 오역 → 최후 폴백 전용 |
| **DeepL API Free** (Worker 경유, 선택) | *(API 키 발급 후 연동 가능)* | 150~300ms | PC·Android·iPhone 100% | 0 KB | **\$0** (월 50만 자 무료) | 일반·기술 문장 속도/자연스러움 우수 (무료 키 필요) |
| **클라이언트 ONNX / Transformers.js** (`opus-mt-en-ko` / NLLB) | *(모바일 메모리 제약)* | 초기 수십 초 + 추론 1~3초 | **iPhone Safari 크래시 위험** | **150~350 MB** | \$0 | 모바일 PWA 실사용 부적합 |

---

## 3. 보안 및 남용 방지 설계

- **오리진 고정**: `Origin: https://academy.sssrobotics.com` 외 모든 요청 `403` 차단.
- **실전 모의고사 차단(Defense-in-Depth)**: 요청 본문에 `timed: true` 포함 시 서버 단에서 `403` 거부.
- **이중 Rate Limit**: IP당 `15회/60초` (`TRANSLATE_IP_LIMIT`), 전체 `120회/60초` (`TRANSLATE_GLOBAL_LIMIT`) 초과 시 `429`.
- **본문 크기 및 입력 제한**: 요청 본문 `4,096 bytes` 초과 시 `413`, 텍스트 `1~500자` 및 영문자 필수 검증(`400`).
- **프롬프트 인젝션 격리**: 사용자 입력을 `<source_text>...</source_text>` 경계로 감싸고 내부 지시 무시 규칙 적용, `max_tokens: 320` 제한.
- **비밀키 비노출**: 선택 `DEEPL_API_KEY`는 Wrangler Secret으로만 저장하며 응답 본문/헤더에 절대 노출하지 않음.

---

## 4. 배포 및 프론트엔드 연결 방법 (별도 PR 제안)

1. 스탠드얼론 Worker 배포 상태:
   - Staging URL: `https://sss-academy-translate.acestark-zip.workers.dev/translate`
   - Health Check: `GET /health`
2. 프론트엔드 연동 시(ChatGPT/PM 승인 후 별도 PR):
   - `cloud-config.js`에 `translateEndpoint: 'https://sss-academy-translate.acestark-zip.workers.dev/translate'` 추가.
   - `backend/translate/client-adapter.mjs`의 `translateWithFallbackServer()`를 `index.html`의 `translateSelectedWord()`에서 `!translatorAvailable()` 분기의 폴백으로 연결 (시간 제한 시험 `bankRun?.timed` 시 무조건 차단).
