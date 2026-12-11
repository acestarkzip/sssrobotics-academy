# SSS Robotics Academy — Automated QA Verification System

Playwright(Chromium · WebKit · Firefox) + Lighthouse CI 기반의 독립형 자동 품질 검증 시스템입니다.  
앱 소스(`index.html`, `pwa.js`, `sw.js`) 및 배포 워크플로와 분리되어 있어 개발 브랜치와 충돌 없이 실행할 수 있습니다.

## 설치
```bash
cd tests/qa-automation
npm install
npx playwright install chromium webkit firefox
```

## 실행 명령
- 전체 자동 검증 및 보고서 자동 생성 (`qa/AUTOMATED_QA_REPORT.md` + `qa/automation-evidence/`):
  ```bash
  npm run test:all
  ```
- 개별 검증:
  - `npm run test:e2e` — TASK 01: E2E 사용자 시나리오 (레슨·번역·단어장·오답·모의고사·새로고침/뒤로가기·백업/복원)
  - `npm run test:mobile` — TASK 02: 모바일/멀티엔진 호환성 (Chromium·WebKit·Firefox × Android/iOS/Desktop)
  - `npm run test:perf` — TASK 03: Lighthouse CI + 런타임 로딩·전환·네트워크·Slow 3G·오프라인
  - `npm run test:faults` — TASK 04: 장애 대응 (번역/피드백 서버 오류, 저장공간 부족, 오프라인, SW 등록 실패)
  - `npm run test:security` — TASK 05: 보안·개인정보 (XSS, 비밀키 스캔, 전송 동의 거부, Worker 403/429/400)
- 운영 사이트 대상 실행 예시:
  ```bash
  QA_BASE_URL=https://academy.sssrobotics.com npm run test:all
  ```
