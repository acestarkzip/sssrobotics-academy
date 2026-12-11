# S급로봇연구소 아카데미 — 야간 집중 개발 및 QA 최종 보고서

- **보고 시각**: 2026-12-11 23:05 KST (목표 마감: 2026-12-12 07:00 KST 조기 완료)
- **담당**: Antigravity (DevOps, Backend & QA Engineer)
- **작업 브랜치 (본 보고서 · 인프라/백엔드/테스트 전용)**: `feature/overnight-backend-qa-20261212` (`origin/main` `b82890c` 분기, `index.html` · `pwa.js` · `sw.js` · `content/` 일체 미수정)
- **별도 프론트엔드 수정 제안 브랜치**: `feature/beta-0-9-9-qa-stabilization` (`7bdbf59`, 작업 규칙에 따라 분리 유지)
- **운영 검증 대상**: `https://academy.sssrobotics.com` (`beta-v0.9.11-2026.12.11` / `beta-2026.12.11.14`, Service Worker `sss-academy-v28`)

---

## 1. 실제 수정·개발한 기능 (`backend/`, `tests/`, `tools/`, `docs/`, `qa/`)

1. **TASK 01 — 피드백 백엔드 보강 및 실배포 (`backend/feedback/worker.mjs`, `tests/feedback-worker.test.mjs`)**
   - `sss-academy-feedback` Cloudflare Worker 실배포 완료 (`https://sss-academy-feedback.acestark-zip.workers.dev/feedback`, Version `b7f119b8-4d82-47d1-bdfe-b1e2cbfc617d`).
   - 관리자 수신 이메일을 Cloudflare Worker Secret(`FEEDBACK_TO`, `secret_text`)으로 안전 등록(Git 미노출).
   - Honeypot 스팸 방어(`website`), 정식 버전(`rc-`/`release-`/`v1.0.0`) 허용 정규식 확장, Resend 호출 10초 `AbortSignal.timeout` 추가.
   - 14개 시나리오 자동화 테스트 스위트(`tests/feedback-worker.test.mjs`) 구축.
2. **TASK 02 — 범용 자체 영한 번역 서버 신규 개발 (`backend/translate/`, `tests/translate-worker.test.mjs`, `docs/TRANSLATION_SERVER.md`)**
   - `backend/translate/glossary.mjs`: OpenUSD·로보틱스 전문 용어 60종 사전(정확 일치 `0 ms` 응답 + 문장 내 용어 자동 추출).
   - `backend/translate/worker.mjs`: Cloudflare Workers AI(`@cf/meta/llama-3.3-70b-instruct-fp8-fast` + OpenUSD 용어 주입 → `@cf/meta/llama-3.1-8b-instruct-fast` → `@cf/meta/m2m100-1.2b` 순차 폴백, 선택 `DEEPL_API_KEY` 연동) + 24시간 Cloudflare Edge Cache + 이중 Rate Limit(IP 15/분, 전체 120/분) + 실전 모의고사 차단(`timed: true` → `403`) + 프롬프트 인젝션 격리(`<source_text>`).
   - `backend/translate/client-adapter.mjs`: 외부 번역 사이트 이동 없이 미지원 브라우저(iOS/Android/Safari/Firefox) 폴백 연결용 독립 클라이언트 어댑터.
   - 스탠드얼론 스테이징 Worker 배포 및 실측 벤치마크 완료 (`https://sss-academy-translate.acestark-zip.workers.dev/translate`, Version `18c4b261-9345-453f-a0b5-6040414efe66`).
3. **TASK 03~06 — 자동화 E2E · PWA · 보안 · 성능 검증 도구 구축**
   - `tests/e2e-browser-pwa.mjs`: 실제 Chrome CDP 기반 운영 사이트 기능·PWA·오프라인·재연결·에뮬레이션 통합 검증.
   - `tests/security-data-safety.test.mjs`: XSS DOM 인젝션, 비밀키 노출 스캔, 프로토타입 오염 방어, `QuotaExceededError` 롤백, 로그인/동기화 상태 자동 검증.
   - `tools/bench-performance.mjs`: 모바일 4배 CPU 스로틀 렌더링·SW 프리캐시 전후 비교·CSS 중복 분석 벤치마크.

---

## 2. 테스트 결과 요약

| 스위트 / 검증 항목 | 대상 | 결과 | 핵심 수치 |
|---|---|---|---|
| `tools/check-release.mjs` + `check-preview.mjs` + `check-pwa.mjs` + `check-account-sync.mjs` | 로컬 `origin/main` + 본 브랜치 | **PASS (100%)** | 기존 30개 검증 그룹 전원 통과 |
| `tests/feedback-worker.test.mjs` | `backend/feedback/worker.mjs` | **PASS (14/14)** | CORS, Rate Limit, Honeypot, Idempotency, 413/415/502, 비밀키 비노출 |
| `tests/translate-worker.test.mjs` | `backend/translate/*` | **PASS (9/9)** | Glossary 0ms, LLM/NMT 폴백, DeepL, 모의고사 차단, 어댑터 |
| `tests/e2e-browser-pwa.mjs` | **실제 운영 `https://academy.sssrobotics.com`** | **PASS (100%)** | 콘솔 오류 0건, 오프라인 30레슨·200문항·110모의·5자료·3도식 정상 |
| `tests/security-data-safety.test.mjs` | 로컬 + 실Chrome CDP | **PASS (100%)** | XSS 0건, 비밀키 0건, `QuotaExceededError` 3종 롤백 통과 |
| Google Lighthouse CLI (Mobile & Desktop) | **실제 운영 `https://academy.sssrobotics.com`** | **100 / 100 / 100 / 100** | FCP 1.2s(M)/0.3s(D), TBT 0ms, CLS 0(M)/0.024(D) |

---

## 3. 발견된 오류 (현재 운영 `origin/main` `b82890c` 기준)

> 작업 규칙상 ChatGPT/Claude의 `index.html`, `pwa.js`, `sw.js`를 본 인프라 브랜치에서 직접 수정하지 않았습니다. 아래 프론트엔드 결함 중 `STAB-001`, `REC-001`, `UI-002`, `STAB-002`, `UI-001`, `REC-002`는 **별도 프론트엔드 제안 브랜치(`feature/beta-0-9-9-qa-stabilization`, `7bdbf59`)에 수정·검증 완료**되어 있습니다.

| ID | 심각도 | 영역 | 현상 및 재현 | 상태 |
|---|---|---|---|---|
| **`STAB-001`** | **Critical** | 문제은행 UI | v2 문제은행의 코드 포함 **11개 문항**(`questions.json` 8 + `questions.mock.json` 3, `q.code: {language, source}`)이 현재 운영 `index.html`에서 전혀 렌더링되지 않음 (`Q-D1-006` 등 코드 없이 출제) | 별도 프론트엔드 브랜치(`7bdbf59`) 수정 완료 · `main` 반영 대기 |
| **`FB-001`** | **High** | TASK 01 | Cloudflare Worker 실배포 및 `FEEDBACK_TO` 완료되었으나 **Resend API 키 미등록**으로 실이메일 발송 불가 (`503`, `cloud-config.js` 비활성) | **관리자 Resend 인증 대기** |
| **`REC-001`** | **High** | 상태 복구 | 운영 PR `#31`은 같은 탭 새로고침(F5)만 복원하며, **앱 완전 종료 후 재실행(콜드 스타트)** 시 마지막 레슨·문제·스크롤 미복원 | 별도 프론트엔드 브랜치(`7bdbf59`) 수정 완료 |
| **`UI-002`** | **High** | 모바일 UI | 모바일 하단 영어 지문 드래그 시 `#wordToolbar`가 선택 텍스트를 덮음(`overlapsSelectionBottom: true`), 스크롤 시 공중 고정 | 별도 프론트엔드 브랜치(`7bdbf59`) 수정 완료 |
| **`STAB-002`** | **Medium** | 테마 UI | 라이트 모드 설정 설치 카드(`#settingsInstallCard`)가 투명 흰색 로고(`brand-logo-192.webp`)를 흰 카드 위에 표시 | 별도 프론트엔드 브랜치(`7bdbf59`) 수정 완료 |
| **`UI-001`** | **Medium** | 접근성 | `390px` 모바일에서 `44px` 미만 터치 영역 6종(`details>summary` 25px, 푸터 링크 37px, 설치 링크 18~25px) | 별도 프론트엔드 브랜치(`7bdbf59`) 수정 완료 |
| **`A11Y-001`** | **Low** | 접근성 (신규) | Google Lighthouse `label-content-name-mismatch` 검출: `.brand-home` (`aria-label="아카데미 홈"` vs 표시 텍스트 `"S급로봇연구소 아카데미"`) 및 홈 `.metric` 버튼의 접근성 이름 불일치 (WCAG 2.5.3) | 프론트엔드 후속 PR 수정 권장 |

---

## 4. 기기·브라우저별 호환성 (실기기 vs 에뮬레이션 명확 구분)

| 환경 | 검증 구분 | 앱 설치 / 중복 안내 | 영어 드래그 · 개념 · 단어장 | 내장 번역기 | 새로고침 · 오답 삭제 · 설정 복귀 | 판정 |
|---|---|---|---|---|---|---|
| **Mac Chrome 159.0.8154.58** | **실제 브라우저 (Real CDP)** | PASS (홈 1개, 설정 미중복) | PASS | **PASS** (16.0초 모델 다운로드 1%→100% + 실제 번역) | PASS | **PASS** |
| **Android Chrome (Pixel 8, 412px)** | **에뮬레이션** *(실기기 미보유)* | PASS (안내 정상, 오버플로우 0) | PASS (에뮬레이션) | 모바일 Chrome 미지원 (자체 번역 서버 폴백 필요) | PASS (에뮬레이션) | **에뮬레이션 PASS / 실기기 NOT_VERIFIED** |
| **iPhone Safari (390px)** | **에뮬레이션** *(실기기 미보유)* | PASS (iOS Safari 가이드 자동 선택) | PASS (에뮬레이션) | WebKit 미지원 (자체 번역 서버 폴백 필요) | PASS (에뮬레이션) | **에뮬레이션 PASS / 실기기 NOT_VERIFIED** |
| **설치된 PWA (`standalone`)** | **에뮬레이션** *(실기기 미보유)* | **PASS** (홈·설정 설치 안내 모두 숨김) | PASS | 호스트 브라우저 의존 | PASS | **에뮬레이션 PASS / 실기기 NOT_VERIFIED** |
| **Mac Safari 27.2** | `safaridriver` 미활성화(HTTP 500) | — | — | WebKit 미지원 | — | **NOT_VERIFIED** |
| **Windows / Mac Edge** | 미설치 / 실기기 미보유 | — | — | Chromium 정책 의존 | — | **NOT_VERIFIED** |

---

## 5. 이메일 연동 상태 (TASK 01 — 정직한 현황 보고)

- **상태**: **부분 완료 (`BLOCKED_ON_RESEND_AUTH` — 실제 Gmail 수신 미확인, 완료로 보고하지 않음)**
- **완료된 항목**:
  - Cloudflare Worker 배포 완료: `https://sss-academy-feedback.acestark-zip.workers.dev/feedback`
  - `FEEDBACK_TO` Secret 등록 완료 (`secret_text`, 코드 비노출)
  - 실서버 스모크 검증 통과 (`/` → `404`, 타 오리진 → `403`, `OPTIONS` → `204`, 키 미등록 요청 → `503`)
  - 14개 단위·보안 테스트 PASS (`tests/feedback-worker.test.mjs`)
- **차단 사유**: Resend API 키(`RESEND_API_KEY`) 발급 및 발신 주소(`FEEDBACK_FROM`: DNS 변경 없는 `onboarding@resend.dev` vs 커스텀 도메인) 선택에 관리자 계정 인증·승인이 필요함.

---

## 6. 범용 자체 번역 서버 상태 (TASK 02)

- **상태**: **백엔드 모듈 개발·스테이징 배포·실측 벤치마크 완료 (운영 프론트엔드 미연결 — 별도 PR 대기)**
- **스테이징 엔드포인트**: `https://sss-academy-translate.acestark-zip.workers.dev/translate` (`GET /health` → `200`, `workersAi: true`)
- **실측 OpenUSD 번역 품질 및 응답 속도 비교** (예시: `"A composition arc combines scene description layers into a single stage."`):
  - **OpenUSD 용어집 정확 일치**: **`102 ms`** (`0 Neurons`) → `"컴포지션 아크(Composition Arc)"`
  - **자체 서버 `Llama-3.3-70B-FP8-Fast` + OpenUSD 용어집 (채택)**: Warm **`1.0~1.3초`** / Edge Cache HIT **`117 ms`** → `"컴포지션 아크(Composition Arc)는 장면 기술 레이어들을 하나의 스테이지(Stage)로 결합합니다."` (**정확도 최상**)
  - **Chrome 159 내장 `Translator`**: 16초 다운로드 후 ~30ms → `"컴포지션 호는 장면 설명 레이어를 단일 스테이지로 결합합니다."` (`arc→호` 오역, iOS/Android 미지원)
  - **`Llama-3.1-8B-Fast`**: 550~970ms → `"시네마 데스크립션"` 환각 발생 (2차 폴백으로 격하)
  - **`M2M100-1.2B` (오픈소스 NMT)**: 2.0~10.3초 → `stage→단계` 오역 + 원문 에코(후처리 적용, 최후 폴백)
- **운영 비용**: **\$0** (Cloudflare Workers AI 무료 일 10,000 Neurons + 24시간 Edge Cache). 상세 비교는 `docs/TRANSLATION_SERVER.md` 참조.

---

## 7. 성능 측정 결과 (TASK 05 — Google Lighthouse & 변경 전후 비교)

### 7.1 운영 사이트(`https://academy.sssrobotics.com/`) Google Lighthouse 실측
| 항목 | Mobile | Desktop |
|---|---|---|
| **Performance / Accessibility / Best Practices / SEO** | **100 / 100 / 100 / 100** | **100 / 100 / 100 / 100** |
| **FCP / LCP / Speed Index** | 1.2 s / 1.2 s / 1.2 s | 0.3 s / 0.4 s / 0.3 s |
| **TBT / CLS** | 0 ms / 0 | 0 ms / 0.024 |
| **총 전송 크기 (gzip)** | 187 KiB (12 requests) | 187 KiB |
| **4배 CPU 스로틀 화면 전환 (모바일 실측)** | 로드맵 `4 ms` · 레슨 `31 ms` · 시험 메뉴 `84 ms` | JS 오류 `0건`, HTTP 4xx/5xx `0건` |

### 7.2 최적화 변경 전후 비교 (제안 기준)
| 최적화 항목 | 변경 전 (현재 운영 `b82890c`) | 변경 후 (제안) | 개선 효과 |
|---|---|---|---|
| **SW 프리캐시 (`sw.js`)** | 31개 항목 / **`2,695.9 KB`** (레거시 v1 `646.3 KB` 포함) | 29개 항목 / **`2,049.6 KB`** (`feature/beta-0-9-9-qa-stabilization` 검증 완료) | **`-646.3 KB` (`-24.0%`)** SW 설치 트래픽 절감 |
| **44px 아이콘 이미지 (`academy-icon-192.png` 등)** | `192×192` PNG `28.0 KiB` + WebP `17.9 KiB` 로드 | `88×88` WebP 2종 추가 시 `~3 KiB` | Lighthouse `image-delivery-insight` **`~43 KiB` 절감 가능** |
| **인라인 CSS 중복 정리 (`index.html`)** | 499규칙 중 **54개 셀렉터 중복** (`38.7 KB`) | 중복 통합·외부 CSS 분리 시 | 파싱·유지보수성 개선 |

---

## 8. 보안 및 데이터 안정성 검증 결과 (TASK 06)

- **XSS 취약점**: 노트·단어장·하이라이트·자료실 Markdown(`resourceMarkup`)에 `<img onerror>`, `<script>`, `<svg onload>`, `javascript:` 주입 테스트 → **실행 0건, 100% 이스케이프/차단 확인**.
- **비밀키 노출**: 전체 공개 파일 13종 + 운영 `cloud-config.js` 스캔 → **API 키·JWT·관리자 개인 이메일·외부 번역 리디렉션 0건**.
- **API 남용 방지**: 피드백 Worker(IP 4/분·전체 30/분·14KB 제한·Honeypot·Idempotency-Key) 및 번역 Worker(IP 15/분·전체 120/분·4KB/500자 제한·모의고사 403·`<source_text>` 격리) 검증 완료.
- **백업·복원 및 프로토타입 오염**: `__proto__` / `constructor` 키 주입 차단 및 정상 학습 데이터 100% 보존 확인.
- **저장 공간 부족(`QuotaExceededError`)**: Chrome CDP에서 `Storage.prototype.setItem` 예외 강제 발생 시 오답 삭제·단어장 저장 모두 **인메모리 롤백 + 사용자 안내 토스트**, 퀴즈 화면은 **`"자동 저장 실패 · 브라우저 저장 공간을 확인하세요."`** 경고 표시 및 예외 0건 확인.
- **로그인 및 동기화**: `cloud-config.js` `enabled: false` 안전 비활성 상태 유지, 게스트 데이터(`sss-academy-v1`) 독립 보관.

---

## 9. 브랜치 및 GitHub PR 현황

- **본 야간 백엔드/테스트/QA 브랜치**: `feature/overnight-backend-qa-20261212`
  - 포함 범위: `backend/feedback/worker.mjs`, `backend/translate/*`, `tests/*`, `tools/bench-performance.mjs`, `docs/TRANSLATION_SERVER.md`, `qa/OVERNIGHT_DEVOPS_QA_REPORT_20261212.md` (프론트엔드 파일 0건 수정)
- **별도 프론트엔드 수정 제안 브랜치**: `feature/beta-0-9-9-qa-stabilization` (`7bdbf59`)
  - 포함 범위: Critical `STAB-001`(코드 11문항 렌더링), `REC-001`/`REC-002`(콜드 재실행 복구), `UI-001`/`UI-002`/`STAB-002`, `sw.js` 프리캐시 최적화

---

## 10. 관리자 추가 조치 필요 항목

1. **[최우선 · TASK 01 완료] Resend 무료 API 키 등록 및 실수신 검증** (약 2분 소요):
   - https://resend.com 에서 관리자 지정 Gmail 계정으로 Send-Only API 키 발급 후 저장소 루트에서 아래 실행:
     ```bash
     cd backend/feedback
     npx wrangler secret put RESEND_API_KEY
     printf '%s' 'S급로봇연구소 아카데미 <onboarding@resend.dev>' | npx wrangler secret put FEEDBACK_FROM
     ```
   - 등록 후 `cloud-config.js`에 `feedbackEndpoint: 'https://sss-academy-feedback.acestark-zip.workers.dev/feedback'`를 반영하는 소규모 PR 병합 → 운영 사이트에서 1건 전송 후 Gmail 수신 확인.
2. **[Critical 수정 반영] 별도 프론트엔드 제안 PR 검토**:
   - 현재 운영 중인 `beta-v0.9.11`에 **코드 포함 11개 문항 미표시(`STAB-001`)** 가 남아 있으므로 `feature/beta-0-9-9-qa-stabilization` 브랜치의 수정 사항 검토·병합 권장.
3. **[선택 · 범용 번역 운영 연결] `translateEndpoint` 연동 승인**:
   - 스탠드얼론 배포·검증이 끝난 `https://sss-academy-translate.acestark-zip.workers.dev/translate`를 iPhone Safari/Android Chrome 폴백으로 연결할 프론트엔드 PR 진행 여부 승인 (무료 10,000 Neurons/일; 추가 품질·속도 필요 시 DeepL 무료 키 선택 등록).
4. **[실기기 최종 확인]**: 실제 iPhone(Safari) · Android(Chrome) · Windows(Edge/Chrome) 단말에서 PWA 설치 및 오프라인 실행 최종 확인 권장.
