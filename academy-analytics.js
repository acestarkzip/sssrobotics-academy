/* Public measurement configuration. A GA4 measurement ID is public; never add API secrets here. */
(() => {
  'use strict';
  const MEASUREMENT_ID = 'G-SMM1M7SHTB'; // Administrator-provided public GA4 measurement ID.
  const configured = /^G-[A-Z0-9]+$/.test(MEASUREMENT_ID) && location.hostname === 'academy.sssrobotics.com';
  const consentKey = 'sss-academy-analytics-consent-v1';
  const privacyBlocked = navigator.globalPrivacyControl === true || navigator.doNotTrack === '1';
  const views = new Set('home settings road library lesson bankMenu bankSession bankResult report cards wrong bookmarks workspace notes highlights expressions resources resource search install guide backup glossary account basicWrong basicRoad legacyQuestion legacyMock mockMenu basicReport questionLessons'.split(' '));
  const events = new Set(['pwa_install_detected','pwa_standalone_launch','lesson_complete','question_answered','question_result','practice_complete','mock_complete','language_changed','translation_opened','vocabulary_saved']);
  let started = false, lastRoute = '', launched = false, installed = false;
  function choice() { try { return localStorage.getItem(consentKey); } catch { return null; } }
  function enabled() { return configured && !privacyBlocked && choice() === 'granted'; }
  function tag() { if (typeof window.gtag === 'function') window.gtag.apply(null, arguments); }
  function originReferrer() { try { return document.referrer ? new URL(document.referrer).origin + '/' : ''; } catch { return ''; } }
  function params(input = {}) {
    const out = {};
    for (const key of ['lesson_id','question_id']) {
      if (typeof input[key] === 'string' && /^[A-Z0-9-]{1,50}$/i.test(input[key])) out[key] = input[key];
    }
    for (const key of ['correct','question_count','correct_count','answered_count']) {
      if (Number.isInteger(input[key]) && input[key] >= 0 && input[key] <= 1000) out[key] = input[key];
    }
    if (['ko','en','both'].includes(input.language)) out.language = input.language;
    if (['practice','mock'].includes(input.study_mode)) out.study_mode = input.study_mode;
    return out;
  }
  function track(name, input) {
    if (!enabled() || !started || !events.has(name)) return false;
    tag('event', name, {...params(input), send_to: MEASUREMENT_ID});
    return true;
  }
  function route() {
    notice();
    setTimeout(notice,0);
    if (!enabled() || !started) return;
    const state = history.state || {};
    const view = views.has(state.view) ? state.view : 'home';
    const slot = view === 'lesson' && Number.isInteger(state.args?.[0]) && state.args[0] >= 0 && state.args[0] < 1000 ? '/' + (state.args[0] + 1) : '';
    const path = '/' + view + slot;
    if (path === lastRoute) return;
    const previous = lastRoute ? location.origin + lastRoute : originReferrer();
    lastRoute = path;
    const page = {page_location: location.origin + path, page_title: 'Academy / ' + view + slot, page_referrer: previous};
    tag('set', page);
    tag('event', 'page_view', {...page, send_to: MEASUREMENT_ID});
  }
  function standalone() { return navigator.standalone === true || window.matchMedia?.('(display-mode: standalone)')?.matches === true; }
  function detectLaunch() {
    if (!launched && standalone() && track('pwa_standalone_launch')) launched = true;
  }
  function start() {
    if (!enabled()) return;
    window['ga-disable-' + MEASUREMENT_ID] = false;
    if (!started) {
      window.dataLayer = window.dataLayer || [];
      window.gtag = window.gtag || function(){ window.dataLayer.push(arguments); };
      tag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
      tag('js',new Date());
      tag('config',MEASUREMENT_ID,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,cookie_domain:location.hostname,page_location:location.origin+'/',page_referrer:originReferrer(),page_title:'Academy'});
      const script = document.createElement('script');
      script.async = true;
      script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(MEASUREMENT_ID);
      script.onerror = () => { started = false; lastRoute = ''; launched = false; script.remove(); };
      document.head.append(script);
      started = true;
    }
    route();
    detectLaunch();
  }
  function updateUI() {
    const status = document.getElementById('academyAnalyticsStatus');
    if (status) status.textContent = !configured ? '통계 서비스 준비 중' : privacyBlocked ? '브라우저 개인정보 보호 설정으로 수집하지 않습니다.' : enabled() ? '선택적 이용 통계 허용됨' : '이용 통계 수집 안 함';
    const allow = document.getElementById('academyAnalyticsAllow');
    if (allow) { allow.disabled = !configured || privacyBlocked; allow.setAttribute('aria-pressed', String(enabled())); }
    const deny = document.getElementById('academyAnalyticsDeny');
    if (deny) { deny.setAttribute('aria-pressed', String(!enabled())); }
    if (choice() || !configured || privacyBlocked) removeNotice();
    else notice();
  }
  function consent(value) {
    if (!['granted','denied'].includes(value)) return;
    if (value === 'granted' && (!configured || privacyBlocked)) return;
    try { localStorage.setItem(consentKey,value); } catch { return; }
    if (enabled()) start();
    else {
      window['ga-disable-' + MEASUREMENT_ID] = true;
      lastRoute = ''; launched = false; installed = false;
      // Remove first-party GA identifiers where accessible. Already transmitted events are not deleted.
      for (const part of (configured ? document.cookie : '').split(';')) {
        const name = part.trim().split('=')[0];
        if (/^_ga(?:_|$)/.test(name)) {
          document.cookie = name + '=; Max-Age=0; path=/; SameSite=Lax; Secure';
          document.cookie = name + '=; Max-Age=0; path=/; domain=' + location.hostname + '; SameSite=Lax; Secure';
        }
      }
    }
    updateUI();
  }
  function settingsCard() {
    return '<section class="card" aria-labelledby="academyAnalyticsTitle"><h2 id="academyAnalyticsTitle">개인정보 및 이용 통계</h2><p>서비스 개선을 위해 선택적으로 Google Analytics에 방문·설치 감지·학습 기능 이용 및 문항별 정오답 여부를 전송합니다. 이메일, 노트, 검색어, 번역 원문, 선택한 답안은 전송하지 않습니다. 브라우저별 식별 쿠키가 사용될 수 있습니다.</p><p>허용하지 않아도 모든 학습 기능을 이용할 수 있습니다. 설정에서 언제든 중단할 수 있으며 이미 전송된 기록은 소급 삭제되지 않습니다.</p><p id="academyAnalyticsStatus" role="status">'+(!configured?'통계 서비스 준비 중':privacyBlocked?'브라우저 개인정보 보호 설정으로 수집하지 않습니다.':enabled()?'선택적 이용 통계 허용됨':'이용 통계 수집 안 함')+'</p><div class="quick"><button type="button" id="academyAnalyticsAllow" aria-pressed="'+enabled()+'" '+(!configured||privacyBlocked?'disabled':'')+' onclick="AcademyAnalytics.consent(\'granted\')">허용</button><button type="button" id="academyAnalyticsDeny" aria-pressed="'+!enabled()+'" onclick="AcademyAnalytics.consent(\'denied\')">허용 안 함</button></div><p><a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google 개인정보처리방침</a></p></section>';
  }
  // First-visit nonmodal banner. Keep the existing consent key and respect saved choices.
  const suppressedViews = new Set(['settings','bankSession','legacyQuestion','legacyMock']);
  let dismissedForPage = false, noticeObserver = null;
  function positionNotice() {
    const section = document.getElementById('academyAnalyticsNotice');
    if (!section) return;
    const nav = document.querySelector('nav[aria-label="주 메뉴"]');
    const rect = nav?.getBoundingClientRect();
    const offset = rect && rect.height > 0 ? Math.max(0, window.innerHeight - rect.top) + 8 : 12;
    section.style.setProperty('--consent-bottom', offset + 'px');
    document.body.style.setProperty('--consent-reserve', Math.ceil(section.getBoundingClientRect().height) + 16 + 'px');
  }
  function removeNotice() {
    noticeObserver?.disconnect(); noticeObserver = null;
    document.getElementById('academyAnalyticsNotice')?.remove();
    document.body?.style.removeProperty('--consent-reserve');
  }
  function notice() {
    const previous = document.getElementById('academyAnalyticsNotice');
    if (!configured || privacyBlocked || choice() || dismissedForPage || suppressedViews.has(history.state?.view) || document.querySelector('.quiz-session')) {
      removeNotice();
      return;
    }
    if (previous) { positionNotice(); return; }
    const app = document.getElementById('app');
    if (!app) return;
    const section = document.createElement('section');
    section.id = 'academyAnalyticsNotice';
    section.className = 'academy-study-consent';
    section.setAttribute('aria-labelledby','academyAnalyticsNoticeTitle');
    section.innerHTML = '<div class="academy-study-consent-copy"><h2 id="academyAnalyticsNoticeTitle">더 좋은 학습 환경을 함께 만들어요</h2><p>Google Analytics로 방문·설치·학습 이용 및 문항별 정오답 통계를 수집해 서비스를 개선합니다. 거부해도 학습할 수 있습니다.</p><details><summary>수집 항목 및 개인정보 안내</summary><p>브라우저 식별 쿠키, 방문 및 이용 시간, 기기, 화면·레슨 이용, 문항별 정오답 여부를 수집할 수 있습니다. 이메일, 노트, 검색어, 번역 원문, 선택한 답안은 직접 전송하지 않습니다. 설정에서 언제든 변경할 수 있습니다. <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google 개인정보처리방침</a></p></details></div><div class="academy-study-consent-actions"><button type="button" data-analytics-choice="granted">허용</button><button type="button" data-analytics-choice="denied">허용 안 함</button></div>';
    section.querySelectorAll('[data-analytics-choice]').forEach(button => button.addEventListener('click', () => {
      consent(button.dataset.analyticsChoice);
      // If persistent storage is unavailable, do not trap the learner or start tracking.
      dismissedForPage = true;
      removeNotice();
    }));
    document.body.append(section);
    positionNotice();
    if (typeof ResizeObserver === 'function') {
      noticeObserver = new ResizeObserver(positionNotice);
      noticeObserver.observe(section);
      const nav = document.querySelector('nav[aria-label="주 메뉴"]');
      if (nav) noticeObserver.observe(nav);
    }
  }
  function init() {
    start(); notice();
    window.addEventListener('resize', positionNotice, {passive:true});
    window.addEventListener('orientationchange', () => setTimeout(positionNotice, 100));
    window.visualViewport?.addEventListener('resize', positionNotice, {passive:true});
    // Route hooks run before some screens finish rendering; recheck after navigation settles.
    document.addEventListener('click', () => setTimeout(notice,0));
    window.addEventListener('appinstalled', () => { if (!installed && track('pwa_install_detected')) installed = true; });
    window.addEventListener('popstate', () => setTimeout(route,0));
    window.addEventListener('pageshow', () => { route(); detectLaunch(); });
    window.addEventListener('storage', e => { if (e.key === consentKey || e.key === null || e.key === 'sss-academy-reset-epoch') { if (enabled()) start(); else window['ga-disable-' + MEASUREMENT_ID] = true; updateUI(); } });
    window.matchMedia?.('(display-mode: standalone)')?.addEventListener?.('change',detectLaunch);
  }
  window.AcademyAnalytics = Object.freeze({init,route,track,consent,settingsCard});
})();
