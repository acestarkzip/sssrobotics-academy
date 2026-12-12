# S급로봇연구소 아카데미 — 정식 출시 승인 체크리스트 및 CI/CD 연동 가이드

> 본 문서는 **TASK 05 (지속적 품질 보증 GitHub Actions 연동 방안)** 및 **TASK 06 (정식 출시 승인 체크리스트)** 기준서입니다.  
> GPT의 배포 워크플로(`.github/workflows/*`)를 직접 수정하지 않고, 관리자/Technical Lead가 검토 후 반영할 수 있는 표준 설계안과 승인 기준을 제공합니다.

---

## PART A. 정식 출시 승인 체크리스트 (Release Sign-Off Checklist)

### 1. 결함 및 품질 게이트 기준 (필수)
- [ ] **P0 (Critical) 결함 `0`건**: 코드 스니펫 11문항(Phase 4 기준 41문항) 렌더링, 데이터 손실, XSS/비밀키 노출, 모의고사 번역 우회 **0건**
- [ ] **P1 (High) 결함 `0`건**:
  - [ ] Desktop Lighthouse Performance `≥ 90` & CLS `≤ 0.10` (PR #39 검증 확인)
  - [ ] 모바일 하단 선택 툴바 겹침 없음 (PR #39 검증 확인)
  - [ ] 앱 완전 종료 후 재실행 시 마지막 학습 화면·스크롤 복원 (`REC-001`)
  - [ ] 번역 Worker 한자(CJK) 혼입 방어(`TR-001`, `fix/backend-translate-cjk-guard-20261212`) 병합 및 Cloudflare 재배포
  - [ ] WCAG 2.2 AA 색상 대비(`≥ 4.5:1` 일반 / `≥ 3.0:1` 대형) 미달 **0건**
- [ ] **P2/P3 권장 해결**: 44px 미만 터치 영역(`UI-001`), WCAG 2.5.3 `label-content-name-mismatch`(`A11Y-001`), 교육 콘텐츠 52건 정밀 개선(`qa/content-full-audit-20261212`)

### 2. 자동화 테스트 전체 통과 기준 (필수)
- [ ] 저장소 기본 Node CI 전량 PASS (`check-release`, `check-preview`, `check-feedback-translation`, `check-pwa`, `check-account-sync`, `check-question-code`, `check-product-layout`)
- [ ] Playwright 핵심 43개 테스트 + 확장 12개 테스트(`05-endurance-stability`, `06-version-update`, `07-accessibility-wcag22`) **신규 회귀 `0`건** 및 P0/P1 실패 **0건**
- [ ] Lighthouse CI Mobile & Desktop 모두 `assertPassed: true`
- [ ] `release.json` (`build`, `version`) ↔ `index.html` (`ACADEMY_BUILD`, `ACADEMY_VERSION`) 일치 및 `sw.js` 캐시 버전 단조 증가 확인

### 3. 실기기 스모크 검증 절차 (필수 — 각 기기 3~5분)

| 대상 기기 | 필수 확인 항목 | 합격 기준 | 확인자 / 일시 |
|---|---|---|---|
| **Android Chrome** | ① `https://academy.sssrobotics.com` 접속 → 앱 설치(홈 화면 추가) ② Standalone 실행 ③ 영어 드래그 → 1클릭 번역 → 단어장 저장 ④ 소프트 키보드 열림 시 피드백 입력창 겹침 없음 ⑤ 비행기 모드 오프라인 레슨/문제은행 열람 | 설치 아이콘 정상, 크래시·잘림 없음, 오프라인 정상 | [ ] 미검증 |
| **iPhone / iPad Safari** | ① Safari 공유 → 홈 화면에 추가 ② 독립 앱 실행 ③ 하단 안전영역(`safe-area-inset-bottom`) 겹침 없음 ④ 번역 동의 저장·철회 ⑤ 오프라인 실행 | Standalone 정상, 하단 바 미겹침 | [ ] 미검증 |
| **Samsung Internet** | ① 다크/라이트 모드 색상 반전 이상 없음 ② 영어 선택 시 브라우저 기본 팝업과 아카데미 번역 툴바 사용 가능 ③ 55문항 모의고사 진입·제출 | 가독성 및 터치 조작 정상 | [ ] 미검증 |
| **구버전 → 신버전 PWA 업데이트** | ① 기존 설치 앱에서 레슨 완료·오답·단어장 1건 이상 저장 ② 새 버전 배포 후 홈 화면에서 업데이트 배너 확인 ③ 새 버전 열기 실행 ④ 기존 학습 기록 100% 유지 확인 | 데이터 유실 0건, 신버전 빌드 표시 | [ ] 미검증 |

### 4. 관리자 이메일 실수신 검증 절차 (필수)
1. 운영 사이트(`https://academy.sssrobotics.com`) → 우측 상단 **설정** → **관리자 피드백** 열기.
2. 유형 `개선 제안`, 제목/본문에 `[운영 실수신 확인]` 문구 포함 후 동의 체크 및 **전송**.
3. 앱 화면 `#feedbackStatus`에 정상 접수 메시지 표시 확인 (HTTP `200`).
4. 관리자 Gmail(`acestark.zip@gmail.com`) 받은편지함 및 스팸함에서 발신자(`sssrobotics.com` 도메인), 버전 문자열, 본문 내용 도착 확인.
5. 동일 내용 즉시 재전송 또는 5회 연속 호출 시 중복/요청 제한 동작 확인.
- **최종 서명**: [ ] 관리자 Gmail 실수신 확인 완료 (`NOT_VERIFIED` → 완료 시 체크)

### 5. 출시 후 장애 대응 및 롤백 절차 (Incident & Rollback Runbook)

| 장애 등급 | 기준 | 목표 대응 시간 | 즉시 조치 |
|---|---|---|---|
| **SEV-1 (긴급 롤백)** | 앱 흰 화면, JS 치명 예외, 학습 기록 초기화, 모의고사 제출 불가, 비밀키/보안 사고 | **15분 이내** | 즉시 `git revert` 롤백 + 버전/SW 단조 증가 배포 |
| **SEV-2 (기능 저하)** | 번역/피드백 Worker `5xx` 지속, 일부 화면 깨짐 | **1시간 이내** | Cloudflare Worker 로그(`wrangler tail`) 확인·이전 Worker 버전 롤백(`wrangler rollback`) |
| **SEV-3 (경미)** | 오탈자, 소규모 UI 정렬 | **차기 패치** | 이슈 등록 후 회귀 테스트 포함 수정 |

#### 안전한 GitHub Pages + PWA 롤백 5단계
1. **원인 커밋 식별**: `git log -5 --oneline main`
2. **안전 역커밋 생성 (강제 푸시 금지)**: `git revert --no-edit <문제 커밋 SHA>`
3. **캐시 강제 전환(필수)**: 롤백 커밋에서 `release.json`의 `build` 끝자리 번호와 `index.html`의 `ACADEMY_BUILD`를 **이전보다 큰 값**으로 올리고, `sw.js`의 `CACHE`를 `v+1`로 증가시킴 *(번호를 되돌리면 이미 신버전을 캐시한 PWA 클라이언트가 업데이트를 감지하지 못함)*.
4. **자동 검증 후 반영**: `node tools/check-release.mjs` 등 CI 전량 통과 확인 후 `main` 반영.
5. **복구 확인**: `curl -s https://academy.sssrobotics.com/release.json` 및 시크릿 창 콘솔 오류 0건, 기존 `localStorage` 학습 기록 보존 확인.

---

## PART B. 지속적 품질 보증 시스템 GitHub Actions 연동 방안 (TASK 05)

> GPT의 기존 `.github/workflows/academy-release-checks.yml`은 건드리지 않고, 아래와 같이 **2계층(Fast Gate + Continuous Deep QA)**으로 분리 연동하는 것을 권장합니다.

### 계층 1 — PR 필수 빠른 게이트 (`academy-release-checks.yml`, ~30초)
- 모든 PR 및 `main` push 시 Node 기반 회귀 테스트 7종 실행 (`check-release`, `check-preview`, `check-feedback-translation`, `check-pwa`, `check-account-sync`, `check-question-code`, `check-product-layout`).
- GitHub `Settings → Branches → main` 보호 규칙에서 **필수 통과 상태 체크**로 지정.

### 계층 2 — 지속적 Playwright + Lighthouse CI 비교 워크플로 (신규 제안 YAML 예시)
- PR 라벨(`qa-full`), `main` 병합 직후, 또는 야간 스케줄(`cron: '0 19 * * *'` = KST 오전 4시)로 실행하여 **이전 `main` 대비 회귀 오류 및 성능 변화**를 자동 보고하고 실패 스크린샷을 Artifact로 업로드합니다.

```yaml
name: Academy Continuous QA (Playwright + LHCI)
on:
  pull_request:
    branches: [main]
  workflow_dispatch:
    inputs:
      base_ref:
        description: 'Baseline Git ref'
        default: 'origin/main'
      head_ref:
        description: 'Target Git ref'
        default: 'HEAD'
  schedule:
    - cron: '0 19 * * *' # 매일 04:00 KST

jobs:
  continuous-qa:
    runs-on: ubuntu-latest
    timeout-minutes: 25
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0
      - uses: actions/setup-node@v4
        with:
          node-version: '22'
          cache: 'npm'
          cache-dependency-path: 'tests/qa-automation/package-lock.json'
      - name: Install QA dependencies and browsers
        working-directory: tests/qa-automation
        run: |
          npm ci
          npx playwright install --with-deps chromium webkit firefox
      - name: Run ref comparison and extended validation
        working-directory: tests/qa-automation
        run: |
          BASE="${{ github.event.inputs.base_ref || 'origin/main' }}"
          HEAD="${{ github.event.inputs.head_ref || 'HEAD' }}"
          node runners/run-ref-comparison.mjs --base="$BASE" --head="$HEAD"
      - name: Upload QA report and failure evidence
        if: always()
        uses: actions/upload-artifact@v4
        with:
          name: qa-continuous-evidence
          path: |
            qa/GPT_PR39_VALIDATION_REPORT.md
            qa/continuous-evidence/
```

### 로컬/수동 브랜치·커밋 지정 실행 방법
```bash
cd tests/qa-automation
# 특정 브랜치 vs main 비교 및 회귀 자동 탐지
npm run test:compare -- --base=origin/main --head=origin/feature/gpt-product-stability-20261212
# 특정 커밋 SHA 지정 비교
npm run test:compare -- --base=969239f --head=c454556
```
