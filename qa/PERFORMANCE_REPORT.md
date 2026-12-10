# S급로봇연구소 아카데미 — 출시 전 운영 인프라 · 접근성 · 성능 검수 보고서

- **작성자**: Antigravity (QA Engineer, S급로봇연구소)
- **검수 일자**: 2026-12-10 (KST)
- **검수 범위 구분**:
  - **TASK 01 (운영 인프라)**: 현재 운영 도메인 `https://academy.sssrobotics.com` (`origin/main` `2ffd7e2`, BETA v0.2) 및 기존 메인 홈페이지 `https://sssrobotics.com` (`https://www.sssrobotics.com/`)
  - **TASK 03 (접근성 및 성능)**: 최신 베타 통합 브랜치 `origin/release/beta-integration` (**`c5f9ca48fbd56e8eefd63d09a8a19860c7877f31`**)
- **실행 도구**: `curl`, Python `ssl`, 내장 라이브 브라우저 검수, Google **Lighthouse v13.8.0** (Mobile & Desktop), [`tests/ux_perf_audit.mjs`](../tests/ux_perf_audit.mjs)

---

## 1. TASK 01 — 운영 인프라 검증 결과

| 항목 | 대상 URL | 상태 | 실측 결과 |
|---|---|---|---|
| **커스텀 도메인 접속** | `https://academy.sssrobotics.com/` | **PASS** | `HTTP/2 200`, GitHub Pages / Fastly(`koreacentral`, `cache-icn1450092-ICN`), `cache-control: max-age=600`, 현재 운영본 `BETA v0.2`(`content-length: 10,947`) 정상 응답 |
| **HTTPS 인증서 유효성 (Academy)** | `academy.sssrobotics.com:443` | **PASS** | **Let's Encrypt (`YR1`)**, TLSv1.2 (`ECDHE-RSA-CHACHA20-POLY1305`), CN/SAN=`academy.sssrobotics.com`, 유효기간 **`2026-12-10 11:36:06 GMT` ~ `2027-03-10 11:36:05 GMT`** |
| **HTTP → HTTPS 리디렉션 (Academy)** | `http://academy.sssrobotics.com/` | **PASS** | `HTTP/1.1 301 Moved Permanently` → `Location: https://academy.sssrobotics.com/` |
| **기존 홈페이지 정상 작동** | `http(s)://sssrobotics.com/` | **PASS** | HTTP/HTTPS 모두 `301` → `https://www.sssrobotics.com/` (`200 OK`), `S급로봇연구소 \| SSS Robotics` 모바일(`382×860`)·데스크톱(`1280×800`) 레이아웃 정상, 네트워크 실패(`>=400`) `0`건. TLS 인증서 유효(`sssrobotics.com`: Google Trust Services `WE1`, ~`2027-03-08`; `www.sssrobotics.com`: Let's Encrypt `YE2` 와일드카드 `*.sssrobotics.com`, ~`2027-03-04`) |
| **브라우저 콘솔 오류 (Academy)** | `https://academy.sssrobotics.com/` | **PASS** | 초기 로드 콘솔 에러 **`0`건**, `manifest.json`/`sw.js` `200`, `favicon.ico`는 구 v0.2 특성상 `404` (`release/beta-integration` `c5f9ca4`에서 해결됨) |
| **브라우저 콘솔 오류 (기존 홈페이지)** | `https://www.sssrobotics.com/` | **INFO (1건, 무관)** | 기존 메인 사이트 자체의 `Content-Security-Policy: script-src`에 의한 외부 스크립트 차단 콘솔 메시지 1건 관찰(아카데미 배포·DNS와 무관, 페이지 렌더링 정상) |

- **인프라 참고 사항**:
  - `https://academy.sssrobotics.com/` 응답 헤더에 `Strict-Transport-Security`(HSTS)가 포함되어 있지 않으므로, GitHub Pages 설정에서 `Enforce HTTPS` 활성화 상태가 유지되는지 운영 배포 시 재확인 권장.
  - `release/beta-integration`(`c5f9ca4`)에 `CNAME`(`academy.sssrobotics.com`)이 포함되어 있어 `main` 병합 시 커스텀 도메인이 안전하게 유지됨.

---

## 2. TASK 03 — Google Lighthouse 점수 (`c5f9ca4`)

> **측정 환경 명시**: 운영 `https://academy.sssrobotics.com`은 아직 v0.2이므로, 최신 `release/beta-integration`(`c5f9ca4`)을 로컬 HTTP(`http://127.0.0.1:18090/`)로 띄워 **Google Lighthouse v13.8.0**으로 측정했습니다. 운영 HTTPS 엣지 네트워크 실측은 배포 직후 별도 재확인이 필요합니다(`미검증`).

| 카테고리 | Mobile 점수 | Desktop 점수 | 주요 세부 결과 |
|---|---:|---:|---|
| **Performance** | **99 / 100** | **100 / 100** | 모바일 FCP `0.9s`, LCP `2.1s`, TBT `0ms`, CLS `0`, SI `0.9s`, TTI `2.1s` / 데스크톱 FCP `0.2s`, LCP `0.5s`, TBT `0ms`, CLS `0.004` |
| **Accessibility** | **100 / 100** | **100 / 100** | 자동 접근성 감사 전 항목 통과 |
| **Best Practices** | **100 / 100** | **100 / 100** | 콘솔 에러·보안/모범사례 감점 0건 |
| **SEO** | **90 / 100** | **90 / 100** | 유일한 감점: `meta-description` (`<meta name="description" content="...">` 누락). 1줄 추가 시 **100점** 달성 가능 |

---

## 3. 색상 대비 및 텍스트 가독성 (WCAG 2.1 기준)

앱 전체 CSS의 핵심 전경/배경 14개 색상 조합에 대한 상대 휘도 기반 명암비 계산 결과: **14/14 전 항목 WCAG 2.1 AA 통과**, **11/14 항목 AAA 통과**.

| 요소 | 전경색 | 배경색 | 명암비 | WCAG AA | WCAG AAA |
|---|---|---|---:|:---:|:---:|
| 본문 텍스트 on 기본 배경 | `#eef4ef` | `#101512` | **16.54:1** | PASS | PASS |
| 본문 텍스트 on 카드 배경 | `#eef4ef` | `#1b251e` | **14.15:1** | PASS | PASS |
| 일반/하단 nav 버튼 텍스트 on 버튼 | `#eef4ef` | `#202c24` | **13.01:1** | PASS | PASS |
| Primary 버튼 텍스트 on Primary 버튼 | `#102017` | `#86e0a2` | **10.63:1** | PASS | PASS |
| 브랜드/링크/정답(`.good`) on 카드 | `#86e0a2` | `#1b251e` | **9.92:1** | PASS | PASS |
| 오답/오류(`.bad`/`#err`) on 카드 | `#ffb394` | `#1b251e` | **9.12:1** | PASS | PASS |
| 한영 병행 `.translation` on 옵션 버튼 | `#b5c8bb` | `#202c24` | **8.25:1** | PASS | PASS |
| Hero D-Day(`.big`, large) on Hero 시작색 | `#86e0a2` | `#233b2a` | **7.63:1** | PASS | PASS |
| 보조 `small` on 기본 배경 | `#9aa99f` | `#101512` | **7.51:1** | PASS | PASS |
| `muted` 텍스트 on 카드 | `#a7b6ac` | `#1b251e` | **7.47:1** | PASS | PASS |
| 보조 `small` on 카드 | `#9aa99f` | `#1b251e` | **6.43:1** | PASS | — |
| 한영 병행 `.translation` on `.selected` 옵션 | `#b5c8bb` | `#314c39` | **5.37:1** | PASS | — |
| Hero `small` 텍스트 on Hero 시작색 | `#9aa99f` | `#233b2a` | **4.94:1** | PASS | — |

---

## 4. 키보드 접근성 및 시맨틱 구조

- **충족 항목 (PASS)**:
  - `<html lang="ko">`, `<header>`, `<main>`, `<nav>` 시맨틱 랜드마크 및 단일 `<h1>` 구조 준수.
  - `button:focus-visible { outline: 2px solid #86e0a2; outline-offset: 2px; }` 포커스 링 적용.
  - 실제 CDP `Tab` 키 순회 시 모든 버튼이 논리 순서대로 포커스 이동(`학습 계획 설정` → `기본 14일 계획으로 계속` → `기간 변경` → `학습 시작` → `전체 로드맵` → `전체 레슨`).
  - 설정 폼 `<input>` 100% `<label for>` 연결(누락 `0`건), 오류 메시지 `role="alert"` 및 백업 상태 `role="status"` 적용.
  - 언어 전환 버튼 및 북마크 버튼에 `aria-pressed` 적용.
- **개선 권장 항목 (Low/Medium)**:
  1. **SPA 화면 전환 시 포커스 관리 부재**: 탭/화면 전환 후 `document.activeElement`가 `BODY`로 남아 스크린리더·키보드 사용자가 새 화면 제목(`<h1>`)으로 자동 이동하지 못함.
  2. **스킵 링크 및 `<nav>` ARIA 보강**: `본문 바로가기` 링크, `<nav aria-label="주 메뉴">`, 활성 탭 `aria-current="page"` 추가 권장.
  3. **상세 레슨 제목 위계**: `H1 → H2 → H3 → H2` 순서는 유효하나, 일부 화면에서 섹션 구분을 위한 `aria-labelledby` 보강 여지 존재.

---

## 5. 초기 로딩 속도, 페이로드, 캐시 효율 및 오프라인 복구

### 5.1 자산 페이로드 크기 (원본 vs Gzip)

| 파일 | 원본 크기 | Gzip 크기 | 로딩 시점 |
|---|---:|---:|---|
| `index.html` | 41,964 B (41.0 KB) | 12,945 B (12.6 KB) | 초기 로드 (필수) |
| `data.js` | 4,076 B (4.0 KB) | 1,911 B (1.9 KB) | 초기 로드 (필수) |
| `manifest.json` + `sw.js` + 아이콘 6종 | 64,683 B (63.2 KB) | 58,527 B (57.2 KB) | SW 설치/브라우저 요청 |
| `content/lessons.json` (30레슨) | 173,854 B (169.8 KB) | 51,237 B (50.0 KB) | 홈/레슨 진입 시 지연 로드 + SW `OPTIONAL` 프리캐시 |
| `content/questions.json` (200문항·한영) | 394,465 B (385.2 KB) | 77,713 B (75.9 KB) | 시험/오답/북마크 진입 시 지연 로드 + SW `OPTIONAL` 프리캐시 |
| `content/curriculum.json` + `sources.json` | 33,908 B (33.1 KB) | 6,731 B (6.6 KB) | SW `OPTIONAL` 프리캐시 |
| **전체 합계 (14개 파일)** | **713,063 B (696.4 KB)** | **209,064 B (204.2 KB)** | 외부 CDN/폰트/프레임워크 의존성 **0건** |

- 초기 화면 렌더링에 필요한 핵심 JS/HTML 페이로드는 gzip 기준 **약 14.5 KB**(상세 레슨 포함 시 **약 64.5 KB**)로 매우 경량임.

### 5.2 런타임 로딩 · 렌더링 · 캐시 · 오프라인 복구 실측 (CDP)

| 측정 항목 | 실측값 | 평가 |
|---|---:|---|
| 초기 Cold Load (TTFB / DOMContentLoaded / Load / FCP) | `11.3 ms` / `112.6 ms` / `112.8 ms` / `172.0 ms` | 매우 빠름 (로컬 HTTP 기준) |
| `loadLibrary()` 30레슨 JSON fetch+파싱 (Cold / SW Warm / Offline) | `8.2 ms` / `8.4 ms` / `9.8 ms` | 즉각 응답 |
| `loadBank()` 200문항 JSON fetch+파싱 (Cold / SW Warm / Offline) | `8.1 ms` / `8.9 ms` / `9.2 ms` | 즉각 응답 |
| 55문항 `finishBank()` 결과 화면 렌더링 시간 / 총 DOM 노드 | **`11.8 ms`** / **1,322 노드** | 55문항 × 4개 보기 해설 전체 렌더링에도 1프레임(16.6ms) 이내 완료 |
| Service Worker v4 (`sss-academy-v4`) 캐시 효율 | 활성(`activated`), 제어(`controlled=true`), **14개 파일 전수 적재** | 첫 방문 시 `CORE` + `OPTIONAL` 모두 적재 완료 |
| 오프라인(`navigator.onLine=false`) 리로드 및 기능 복구 | 리로드 `625 ms`, 오프라인 30레슨 + 55문항 모의고사 정상 시작 | **PASS** |

- **캐시 효율 개선 제안 (Low/Medium)**:
  1. 현재 `sw.js`는 모든 GET 요청에 Network-First를 사용하므로 온라인 재방문마다 `lessons.json`(gzip 50 KB)·`questions.json`(gzip 76 KB)을 네트워크로 재요청함(GitHub Pages `max-age=600` 브라우저 캐시 만료 후). 추후 Stale-While-Revalidate 전략 또는 버전 쿼리스트링 도입 시 모바일 데이터 사용량을 더욱 절감할 수 있음.
  2. `index.html`에 `<meta name="description" content="S급로봇연구소 아카데미 — NVIDIA OpenUSD Associate 자격 대비 30개 상세 레슨, 200문항 한영 문제은행, 55문항 실전 모의고사">` 1줄 추가 시 Lighthouse SEO 점수가 `90` → **`100`**으로 즉시 상승함.

---

## 6. 미검증 항목 (`NOT_VERIFIED`)

아래 항목은 현재 단계에서 직접 측정할 수 없어 **미검증**으로 명시합니다.

1. **운영 HTTPS (`https://academy.sssrobotics.com`) 기준 `c5f9ca4` 배포 후 실네트워크(모바일 4G/LTE) Lighthouse 실측** (현재 운영 URL은 v0.2 상태이므로 로컬 HTTP 기준으로만 Lighthouse 실행).
2. **실제 스마트폰(Android Chrome / iOS Safari) PWA 설치, 오프라인 실행, v0.2→v0.4 SW 업데이트 전환 실기기 테스트** (`IT-22`).
3. **저사양 모바일 실기기에서의 55문항 결과 화면(1,322 DOM 노드) 스크롤 프레임률(FPS)** 실측.
