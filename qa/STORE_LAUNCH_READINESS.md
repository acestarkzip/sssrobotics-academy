# S급로봇연구소 아카데미 — 앱스토어(App Store) 및 플레이스토어(Google Play) 출시 준비 체크리스트

- **작성자**: Antigravity (QA Engineer, S급로봇연구소)
- **작성 일자**: 2026-12-11 (KST)
- **대상 서비스**: S급로봇연구소 아카데미 (`https://academy.sssrobotics.com/`)

---

## 1. 플랫폼별 패키징 전략 및 핵심 심사 리스크

| 구분 | Google Play Store (Android) | Apple App Store (iOS) |
|---|---|---|
| **권장 패키징** | **TWA (Trusted Web Activity / Bubblewrap)** 또는 **Capacitor** | **Capacitor 기반 네이티브 셸** (단순 웹뷰 래퍼 지양) |
| **가장 큰 심사 리스크** | `assetlinks.json` 디지털 자산 링크 검증 실패 시 주소창 노출 | **App Store Review Guideline 4.2 (Minimum Functionality)** — 단순 웹사이트 포장(WebView wrapper)으로 판정 시 **높은 확률로 거절**됨 |
| **대응 방안** | `https://academy.sssrobotics.com/.well-known/assetlinks.json` 배포 + Play App Signing SHA-256 지문 등록 + `manifest.json` 192/512 PNG 확인 | iOS 심사 통과를 위해 **네이티브 기능 2종 이상 통합 권장**: (1) 로컬 학습 리마인더 푸시 알림(`UNUserNotificationCenter`), (2) 네이티브 공유/오프라인 번들 내장, (3) iOS Haptics·위젯 또는 Sign in with Apple(로그인 도입 시 필수) |

---

## 2. 계정·법무·정책 필수 준비 항목

- [ ] **개발자 계정 등록**:
  - Google Play Console 개발자 계정 (\$25 일회성, 개인 개발자 신규 계정은 **14일간 최소 12~20명 비공개 테스트 의무** 확인 필수)
  - Apple Developer Program (\$99/년, 법인/개인 사업자 시 D-U-N-S 번호 준비)
- [ ] **개인정보처리방침 (Privacy Policy URL)**:
  - 공개 HTTPS URL 게시 (예: `https://academy.sssrobotics.com/privacy.html` 또는 `sssrobotics.com` 내 경로)
  - 로컬 저장 항목(`localStorage`), 외부 번역 링크 클릭 시 선택 텍스트 외부 전달 고지, 향후 계정 로그인 시 수집 항목(이메일·학습 기록) 명시
- [ ] **계정 및 데이터 삭제 경로 (로그인 기능 활성화 시 필수)**:
  - **Apple Guideline 5.1.1(v)**: 앱 내 직접 계정 영구 삭제 버튼 필수
  - **Google Play Data Deletion**: 앱 내 삭제 + 웹 삭제 요청 URL 필수
- [ ] **상표권·비공식 고지 (IP / Trademark Compliance)**:
  - 스토어 제목·부제·설명에서 **"NVIDIA", "OpenUSD 공식"**을 공식 제휴처럼 오인시키지 않도록 표기 (예: *"OpenUSD 자격증 대비 독립 학습 앱 — NVIDIA 공식 앱이 아닙니다"*)
  - 스크린샷에 제3자 로고 무단 사용 금지

---

## 3. 스토어 등록 자산 및 메타데이터

### 공통 메타데이터
- [ ] 앱 이름 (30자 이내): `S급로봇연구소 아카데미` (홈 화면 짧은 이름 `short_name` 실기기 말줄임 확인)
- [ ] 지원 이메일·지원 URL(`https://sssrobotics.com` 또는 전용 지원 페이지)·버전 릴리스 노트
- [ ] 연령 등급 설문 완료 (전체 이용가 / 4+ 예상)

### Google Play 필수 그래픽 자산
- [ ] **앱 아이콘**: `512×512` 32-bit PNG (불투명, 모서리 라운딩 없이 사각형 제공 — Play가 자동 마스킹)
- [ ] **그래픽 이미지 (Feature Graphic)**: `1024×500` PNG/JPG
- [ ] **휴대전화 스크린샷**: 최소 2장(권장 4~8장), `16:9` 또는 `9:16` (실제 단말 또는 Android 에뮬레이터 캡처, 한국어·다크/라이트 핵심 화면)
- [ ] **태블릿 스크린샷** (선택이지만 태블릿 노출 시 7인치/10인치 각 2장 이상)

### Apple App Store 필수 그래픽 자산
- [ ] **앱 아이콘**: `1024×1024` PNG (알파 채널/투명도 완전 제거, 불투명 RGB)
- [ ] **iPhone 스크린샷**: **6.9인치 (`1320×2868` 또는 `1290×2796`)** 필수 (최소 3~5장)
- [ ] **iPad 스크린샷**: iPad 지원 시 **13인치 (`2064×2752`)** 필수
- [ ] **App Privacy Nutrition Label**: 수집 데이터 유형(미로그인 시 "수집 데이터 없음", 로그인 도입 시 이메일·사용자 콘텐츠 선언)

---

## 4. 기술적 사전 검증 체크리스트 (스토어 제출 직전)

- [ ] **오프라인·초기 번들**: 앱 최초 실행 시 네트워크가 불안정해도 크래시 없이 기본 UI/안내 표시 (iOS 심사 시 오프라인/IPv6 환경 테스트 수행)
- [ ] **외부 링크 처리**: 외부 번역 링크·공식 문서 링크가 앱 내 웹뷰에 갇히지 않고 `SFSafariViewController`(iOS) / `Custom Tabs`(Android)로 안전하게 열리고 복귀되는지 확인
- [ ] **Android 뒤로가기 & iOS 스와이프**: 중첩 히스토리 뒤로가기 및 홈 2회 뒤로가기 종료가 TWA/Capacitor 환경에서 자연스럽게 작동하는지 실기기 검증
- [ ] **iOS Safe Area & 키보드**: 노치/Dynamic Island 상단, 홈 인디케이터 하단(`env(safe-area-inset-bottom)`), 학습 노트·단어장·검색 입력 시 가상 키보드 가림 없음 확인
- [ ] **Sign in with Apple (iOS 조건부 필수)**: 향후 이메일 외 소셜 로그인(Google/Kakao 등)을 추가하면 Apple 정책상 **Sign in with Apple** 동시 제공 필수
- [ ] **테스트 계정 제공 (심사용)**: 로그인 기능 포함 제출 시 Apple/Google 심사팀이 즉시 사용할 수 있는 데모 계정 또는 OTP 우회 테스트 계정을 심사 메모에 기입

---

## 5. 권장 출시 로드맵 (단계별)

1. **Phase 1 (현재 — 웹/PWA 안정화 완료)**: `qa/pre-release-stabilization` 병합 → 운영 `https://academy.sssrobotics.com/` 배포 → Android/iOS 실기기 + 베타 교육생 3~5명 7일 테스트 완료
2. **Phase 2 (Google Play 우선 출시)**: 개인정보처리방침 게시 → Bubblewrap TWA 패키징 + `assetlinks.json` → 비공개 테스트(14일) → Google Play 프로덕션 출시
3. **Phase 3 (Apple App Store 출시)**: Capacitor iOS 셸 + 로컬 학습 리마인더 알림/오프라인 번들/계정 삭제 통합 → TestFlight 외부 베타 → App Store 심사 제출
