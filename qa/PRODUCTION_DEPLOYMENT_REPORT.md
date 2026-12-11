# S급로봇연구소 아카데미 — 운영 배포 검증 보고서 (`v0.9.0-beta.1`)

- **작성자**: Antigravity (QA Engineer, S급로봇연구소)
- **검증 일시**: 2026-12-11 (KST)
- **검증 대상**:
  - 배포 버전: **`v0.9.0-beta.1`**
  - 운영 주소: `https://academy.sssrobotics.com/` (기존 메인 홈페이지: `https://sssrobotics.com/` → `https://www.sssrobotics.com/`)
  - 운영 브랜치 및 실제 검증 커밋 SHA: `origin/main` **`881bd03ae828c987a94d9d5c9ca3fd79873adcbf`**
  - Service Worker 캐시 버전: **`sss-academy-v9`**
- **검증 방법**: 원본 운영 코드 무수정, 실운영 HTTPS/TLS(`curl`·`openssl`) + 실운영 오리진 Headless Chrome CDP 브라우저·네트워크·Service Worker·오프라인 검증 + 실운영 스크린샷 7종 육안 검수

---

## 1. 최종 운영 검증 판정 (Executive Summary)

> **최종 운영 검증 판정: ✅ PASS** *(단, 9번 물리 실기기 Android/iOS 테스트는 로컬 QA 환경 제약으로 `미검증 (NOT_VERIFIED)` 구분)*

| 항목 | 결과 |
|---|---|
| **최종 운영 판정** | **✅ PASS** |
| **검증 완료 항목 (1~8번)** | **8 / 8 PASS** (SHA-256 5/5 일치 · TLS 유효 · 콘솔/네트워크 에러 0건 · SW `v4→v9` 전환 및 오프라인 정상) |
| **미검증 항목 (9번)** | **Android / iOS 물리 실기기 테스트 (`NOT_VERIFIED`)** — 실기기 미보유 QA 환경 |
| **운영 아카데미 콘솔 / HTTP / 네트워크 오류** | **0건 / 0건 / 0건** |
| **실제 배포 커밋 일치 여부** | `origin/main` `881bd03ae828c987a94d9d5c9ca3fd79873adcbf`와 운영 서빙 파일 5종 **SHA-256 100% 일치** |

---

## 2. 9개 최종 운영 검증 항목 상세 결과

| # | 검증 항목 | 검증 방법 | 결과 | 실측 근거 (실운영 환경 측정치) |
|---:|---|---|---|---|
| **1** | **GitHub Pages 배포 성공 여부** | `git fetch` + `curl` + SHA-256 대조 | **PASS** | `origin/main` = `881bd03ae828c987a94d9d5c9ca3fd79873adcbf`. `https://academy.sssrobotics.com/` `HTTP/2 200` (`Server: GitHub.com`, `Last-Modified: Fri, 11 Dec 2026 09:54:39 GMT`). 핵심 5개 파일(`index.html`, `sw.js`, `pwa.js`, `academy-qr.svg`, `manifest.json`) 모두 `881bd03`과 **SHA-256 바이트 단위 100% 일치** |
| **2** | **운영 사이트 신규 UI 반영** | 실운영 CDP + 육안 검수 | **PASS** | `오늘의 학습`, OpenUSD 중앙 노드 큐브, 30레슨·200문항, 55문항·60분 모의고사, 전폭 `학습 자료실` + 4버튼 2×2 대칭(`featuredFull: true`, `sym2x2: true`), `390px` 가로 오버플로우 **0건**, 자료실 5종(링크 55·구분선 23·표 32) 정상 반영 확인 |
| **3** | **HTTPS 인증서 및 HTTP 리디렉션** | `curl -I` + `openssl s_client` | **PASS** | • **HTTP → HTTPS**: `http://academy.sssrobotics.com/` → `HTTP/1.1 301 Moved Permanently` → `Location: https://academy.sssrobotics.com/`<br>• **TLS 인증서**: `CN=academy.sssrobotics.com` (`SAN: DNS:academy.sssrobotics.com`), 발급자 `Let's Encrypt (YR1)`, 유효기간 **`2026-12-10 ~ 2027-03-10 GMT`** (유효) |
| **4** | **기존 `sssrobotics.com` 홈페이지 정상 작동** | `curl -I` + 실운영 CDP + 육안 검수 | **PASS** | `http://sssrobotics.com/` → `301` → `https://www.sssrobotics.com/` (`HTTP/2 200`, Cloudflare + GitHub Pages). 타이틀 `S급로봇연구소 | SSS Robotics`, 히어로 `SIMULATE. ENGINEER. BUILD.` 정상 렌더링, HTTP 오류 0건 *(참고: 메인 사이트 자체의 기존 Cloudflare Web Analytics `beacon.min.js` 버전 경로 CSP 경고 1건은 아카데미 배포 이전부터 존재한 별도 메인 사이트 설정 사항으로 아카데미 배포와 무관)* |
| **5** | **운영 환경 콘솔 및 네트워크 오류** | 실운영 CDP 전 화면 순회 | **PASS** | `https://academy.sssrobotics.com/` 홈·로드맵·모의고사·학습 자료실 5종·PWA 설치 페이지 순회 중 **Console Error 0건**, **HTTP 4xx/5xx 0건**, **Network Failure 0건** |
| **6** | **PWA 설치 안내 및 QR코드** | 실운영 CDP + Vision 디코딩 검증 | **PASS** | 운영 페이지에서 실제 Chromium `beforeinstallprompt` 수신 및 `앱 설치하기` 버튼 노출 확인. `academy-qr.svg` 정상 로드(`qrLoaded: true`), 텍스트 링크 및 QR 실제 디코드 페이로드 모두 **`https://academy.sssrobotics.com/`** 100% 일치 |
| **7** | **기존 버전에서 `v9` 업데이트 전환** | 실운영 오리진 `v4 → v9` SW 활성화 검증 | **PASS** *(실기기 전환은 `NOT_VERIFIED`)* | 운영 오리진 `https://academy.sssrobotics.com/`에 구 캐시 `sss-academy-v4`를 사전 생성한 뒤 `sw.js` (`sss-academy-v9`) 활성화 실행: **`state: "activated"`**, **`v4Deleted: true`**(`caches.keys()`에 `["sss-academy-v9"]`만 잔존), **21개 자산 사전 캐싱**(`v9Count: 21`) 확인 |
| **8** | **학습 기록 보존 및 오프라인 학습** | 실운영 오리진 레거시 상태 + 오프라인 에뮬레이션 | **PASS** *(실기기 오프라인은 `NOT_VERIFIED`)* | 운영 오리진에 기존 학습 기록(`sss-academy-v1`: `done`, `libraryDone`, `bankWrong`, `bookmarks`, `bankHistory`) 주입 후 `navigator.onLine = false` 오프라인 리로드 검증: **`controllerActive: true`**, 30레슨·200문항·5종 자료실 전수(`offlineResourcesOk: [true, true, true, true, true]`) 오프라인 열람 및 학습 기록 100% 보존 확인 |
| **9** | **Android 및 iOS 실기기 테스트 가능 여부** | 환경 확인 | **미검증 (`NOT_VERIFIED`)** | 현재 로컬 QA 환경에 물리 Android/iOS 스마트폰이 연결되어 있지 않아 실기기 테스트를 직접 수행할 수 없음 (아래 5절 PM/실기기 확인 체크리스트로 분리) |

---

## 3. 배포 파일 SHA-256 무결성 대조 (`origin/main` `881bd03` vs 실운영)

| 파일 | 실운영 SHA-256 (앞 16자리) | `881bd03` 일치 |
|---|---|---|
| `index.html` | `e735437b936bd337` | **MATCH** |
| `sw.js` (`sss-academy-v9`) | `4709d1e45b7b3631` | **MATCH** |
| `pwa.js` | `4cf8bcb47289f6c2` | **MATCH** |
| `academy-qr.svg` | `c34b08d6bb46daef` | **MATCH** |
| `manifest.json` | `c9ac07c89d68804a` | **MATCH** |

---

## 4. 실제 운영 사이트 스크린샷 (`https://academy.sssrobotics.com/` & `https://www.sssrobotics.com/`)

| # | 운영 화면 | 뷰포트 | 스크린샷 |
|---:|---|---|---|
| **1** | 운영 아카데미 홈 (`오늘의 학습` + PWA 설치 카드) | 모바일 `390×844` | [live-390-01-academy-home.png](./screenshots/prod-live/live-390-01-academy-home.png) |
| **2** | 운영 아카데미 홈 (데스크톱 대시보드) | 데스크톱 `1280×800` | [live-1280-01-academy-home.png](./screenshots/prod-live/live-1280-01-academy-home.png) |
| **3** | 운영 아카데미 홈 (`학습 자료실` 전폭 + 4버튼 2×2 대칭) | 모바일 `390×844` | [live-390-02-academy-toolsgrid.png](./screenshots/prod-live/live-390-02-academy-toolsgrid.png) |
| **4** | 운영 학습 자료실 (`01 요약집` 링크·구분선·표) | 모바일 `390×844` | [live-390-03-academy-resources.png](./screenshots/prod-live/live-390-03-academy-resources.png) |
| **5** | 운영 PWA 앱 설치 및 QR코드 페이지 (모바일) | 모바일 `390×844` | [live-390-04-academy-pwa-qr.png](./screenshots/prod-live/live-390-04-academy-pwa-qr.png) |
| **6** | 운영 PWA 앱 설치 및 QR코드 페이지 (데스크톱) | 데스크톱 `1280×800` | [live-1280-04-academy-pwa-qr.png](./screenshots/prod-live/live-1280-04-academy-pwa-qr.png) |
| **7** | 기존 메인 홈페이지 (`https://www.sssrobotics.com/`) | 데스크톱 `1280×800` | [live-1280-05-main-homepage.png](./screenshots/prod-live/live-1280-05-main-homepage.png) |

---

## 5. 실기기 미검증 항목 (`NOT_VERIFIED`) 및 PM 실기기 최종 확인 가이드

로컬 QA 환경에서는 실제 스마트폰 하드웨어 테스트를 수행할 수 없으므로, 아래 항목은 **`미검증 (NOT_VERIFIED)`** 상태로 명시합니다. PM께서 보유하신 스마트폰에서 `https://academy.sssrobotics.com/` 접속 후 아래 5개 항목만 최종 확인하시면 실기기 검증까지 완료됩니다.

- [ ] **Android Chrome 실기기 설치**: `https://academy.sssrobotics.com/` 접속 → `앱 설치하기` 또는 `⋮ → 앱 설치` 실행 → 홈 화면 아이콘 크롭(`icon-512-maskable.png`) 및 주소창 없는 스탠드얼론 실행 확인
- [ ] **iOS Safari 실기기 홈 화면 추가**: Safari 공유 → `홈 화면에 추가` → `apple-touch-icon.png` 선명도 및 하단 홈 인디케이터(`safe-area-inset-bottom`) 겹침 없음 확인
- [ ] **실기기 카메라 QR 스캔**: PC 화면의 `아카데미 앱 설치` QR코드를 스마트폰 카메라로 스캔해 `https://academy.sssrobotics.com/`으로 정상 이동 확인
- [ ] **기존 설치 단말 `v9` 업데이트 & 기록 보존**: 기존 버전 사용 단말에서 업데이트 알림 확인 → 앱 완전 종료 후 재실행 → 신규 UI 반영 및 기존 진도·오답·북마크·D-Day 보존 확인
- [ ] **실기기 비행기 모드 오프라인 실행**: 1회 이상 접속 후 비행기 모드 전환 → 홈 화면 앱 재실행 → 레슨·문제 풀이·학습 자료실 5종 오프라인 열람 확인
