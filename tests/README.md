# SSS Robotics Academy — Automated QA Tests

외부 npm/pip 패키지 설치 없이 **Node.js 22+**, **Python 3 (표준 라이브러리)**, **Google Chrome / Chromium**만으로 실행 가능한 자동화 검수 스크립트입니다.

## 포함된 스크립트

| 파일 | 역할 | 커버 항목 |
|---|---|---|
| `tests/ux_perf_audit.mjs` | 출시 전 반응형(320~1280px)·터치 타깃·WCAG 명암비·키보드 접근성·로딩/캐시/오프라인 성능 CDP 감사 | `TASK 02`, `TASK 03`, `BUG-023`, `BUG-024` |
| `tests/integration_r3.mjs` | 3차 전체 통합·신규 기능 Chrome CDP E2E 자동화 | `IT-01`~`IT-22`, `NF-01`~`NF-07`, `CONSOLE` |
| `tests/reverify_unverified.mjs` | Chrome DevTools Protocol(CDP) 기반 미검증 4건 재검수 E2E 자동화 | `TC-11`, `TC-18A`, `TC-18B`, `TC-30`, `TC-31`, `REG-01`(`BUG-002`) |
| `tests/verify_pwa_assets.py` | PWA 브랜드 아이콘 5종 픽셀 규격·투명도·W3C maskable 안전 영역(80% 원, 반경 204.8px)·멀티프레임 ICO 검증 | `BUG-003` 에셋 검증 |

## 실행 방법

### 1. 미검증 4건 + 회귀 E2E 자동화 (`TC-11`, `TC-18`, `TC-30`, `TC-31`)

```bash
# 현재 디렉터리(또는 통합 스테이징 디렉터리) 대상으로 실행
node tests/reverify_unverified.mjs --dir .

# 결과를 JSON으로 저장
node tests/reverify_unverified.mjs --dir . --json /tmp/qa-reverify.json

# Chrome 경로를 직접 지정할 경우
node tests/reverify_unverified.mjs --dir . --chrome "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
```

### 2. PWA 아이콘 규격 및 maskable 안전 영역 검증

```bash
python3 tests/verify_pwa_assets.py .
```

> **참고**: `TC-31` 중 OS 레벨 홈 화면 설치 프롬프트(Android Chrome 설치 배너, iOS Safari 공유 → 홈 화면에 추가)는 실기기 수동 확인 절차를 병행해야 합니다. 상세 절차는 [`qa/INTEGRATION_TEST_PLAN.md`](../qa/INTEGRATION_TEST_PLAN.md)을 참조하세요.
