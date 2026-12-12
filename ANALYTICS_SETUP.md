# Academy Analytics 운영 안내

## 상태
아카데미 전용 웹 스트림 G-SMM1M7SHTB (16535027363, https://academy.sssrobotics.com)를 사용한다. 이전 인증 프로젝트의 측정 ID는 사용하지 않는다. 관리자 화면에서 향상된 측정 OFF를 확인했다. 별도 GTM 컨테이너는 설치하지 않는다.

## 활성화 절차
1. https://analytics.google.com/ 에 관리자 계정으로 로그인하여 GA4 속성 'SSS Robotics Academy'를 생성하거나 기존 속성을 확인한다. 보고 시간대는 Asia/Seoul.
2. 웹 스트림 생성 및 측정 ID 설정 완료. API 비밀키나 로그인 정보는 필요하지 않다.
3. 스트림의 향상된 측정을 끈다(수동 SPA page_view 중복 및 검색어·폼·클릭 등 의도하지 않은 정보 수집 방지). Google Signals, 광고 개인화, 사용자 제공 데이터 수집도 비활성화한다. 적절한 데이터 보존기간과 데이터 접근 권한을 설정한다.
4. 내부 개발자 IP를 Internal traffic으로 정의하고 필터를 Testing 상태에서 확인한 뒤 활성화한다. 개발자 브라우저에서 통계를 허용하지 않는 방법도 있다.
5. 측정 ID 입력 완료. 배포 시 index.html ACADEMY_BUILD, release.json build 및 sw.js CACHE를 일치시킨다. 기존 앱의 개인정보처리방침에 분석 서비스, 목적, 수집 항목, 보존 기간, 국외 이전 등 필요한 내용을 검토·반영한다.
6. 승인 후 배포하여 Chrome/Android, iOS 홈 화면, Safari, PC에서 동의 전 요청 없음, 동의 후 실시간 보고서 및 DebugView 이벤트, 재방문, 설치와 앱 실행 구분, 동의 철회, 오프라인 학습, 업데이트 동작을 직접 확인한다.

공식 문서: https://support.google.com/analytics/answer/9304153
SPA: https://developers.google.com/analytics/devguides/collection/ga4/single-page-applications

## 관리자 전용 통계
초기에는 Google 계정 권한으로 보호되는 GA4 보고서 및 탐색을 사용한다. 맞춤 관리자 대시보드는 인증이 적용된 별도 서버 또는 제한 공유 Looker Studio 보고서로 구성할 수 있다. 공개 GitHub Pages에 통계 API 키나 서비스 계정 키를 넣지 않는다.

| 지표 | 정의 |
| --- | --- |
| 누적 방문자 | 수집 시작일부터 조회한 총 사용자(동의한 브라우저 식별자 기반 추정치) |
| 신규 방문자 | 신규 사용자 |
| 실시간 활성 사용자 | GA4 실시간 최근 5분/30분 활성 사용자; 동시 접속자 정확한 수가 아님 |
| DAU/WAU/MAU | 최근 1/7/30일 활성 사용자 |
| 재방문 | Returning users 및 코호트 탐색의 D1/D7/D30 |
| 설치 감지 사용자 | pwa_install_detected 이벤트의 총 사용자, Chromium 계열에서 감지 |
| 설치 모드 실행 사용자 | pwa_standalone_launch 이벤트의 총 사용자, iOS 포함 가능 |
| 설치 감지 전환율 | 동일 기간 설치 감지 이벤트 발생 사용자 / 전체 사용자; 정확한 전체 설치율은 아님 |

설치 감지 사용자와 설치 모드 실행 사용자를 합산하지 않는다. 설치 및 삭제 총량을 완전히 알 수 없고 iOS에서는 설치 자체가 감지되지 않을 수 있다. 여러 기기·쿠키 삭제·동의 거부·광고 차단·오프라인 상태로 인한 차이가 있다. 과거에 수집하지 않은 데이터는 복구되지 않는다.

## 학습 이벤트
- page_view: 허용된 내부 화면 이름 및 레슨 순번만 사용
- lesson_complete: lesson_id
- question_answered: question_id, study_mode (답 선택 횟수, 정답 여부 미포함)
- question_result: 제출된 응답의 question_id, correct (0/1), study_mode
- practice_complete / mock_complete: question_count, correct_count, answered_count
- language_changed: language
- translation_opened / vocabulary_saved: 기능 사용 여부만
- pwa_install_detected / pwa_standalone_launch: 각각 별도 이벤트

GA4 관리자에서 이벤트 범위 맞춤 측정기준 lesson_id, question_id, study_mode, language를 등록한다. 맞춤 측정항목 correct, question_count, correct_count, answered_count를 정수로 등록하면 탐색에서 정답률을 계산할 수 있다. 검색어, 계정 ID, 이메일, 노트, 단어장 내용, 번역 원문, 선택한 보기 내용은 이벤트에 포함하지 않는다. 정오답 여부는 동의 안내에 포함한다. 최초 접속 시 영어 기본 중앙 안내 모달을 표시한다. 우측 상단 EN/KO 전환, 좌측 통계 미동의 및 우측 동의 선택으로 한 번에 시작한다. 기존 동의 기록은 보존하며 ESC로 닫아도 동의로 처리하지 않는다. 설정 화면에서는 기존 설정 컨트롤을 사용하고 시험 진행 중에는 표시하지 않는다. 동의 전에는 수집하지 않으므로 미동의 방문 또는 설치는 누락될 수 있다. 미동의 또는 무응답 상태에서도 모든 학습 기능을 정상 이용할 수 있다. 선택한 사용자는 다시 묻지 않는다. 설정에서 철회 가능하다. GA4의 자동 수집 및 쿠키 사용은 실제 계정에서 검증한다.

## 검증
문법 검사: analytics JS 및 index.html 인라인 JS.
모의 브라우저 검증: 동의 전 외부 스크립트 없음, 동의 후 첫 페이지뷰, standalone 실행, 페이지뷰 중복 제거, URL/route argument 정제, 설치 중복 차단, 이벤트 허용 목록, 동의 철회, ID 미설정/다른 호스트/GPC 차단. 실제 GA4 수신, 실제 기기 E2E, 개인정보 문서 검토는 활성화 단계에서 필요하다.
