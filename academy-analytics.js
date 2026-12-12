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
  function consentStatus() {
    return !configured ? '통계 서비스 준비 중' : privacyBlocked ? '브라우저 개인정보 보호 설정으로 수집 차단됨' : choice()==='granted' ? '이용 통계 허용됨' : choice()==='denied' ? '이용 통계 허용 안 함' : '동의 여부 미선택 · 수집 안 함';
  }
  function consentHelp() {
    if (!configured) return '통계 서비스가 준비되면 선택할 수 있습니다.';
    if (privacyBlocked) {
      const signals = [navigator.globalPrivacyControl === true ? 'GPC' : '', navigator.doNotTrack === '1' ? 'DNT' : ''].filter(Boolean).join(' · ');
      return '브라우저의 개인정보 보호 신호('+signals+')를 존중하여 수집하지 않습니다. 이 앱에서 차단을 해제할 수 없습니다. 원하시는 경우 브라우저의 개인정보 보호 설정을 변경한 후 앱을 다시 열어 확인하세요. 기존 동의 기록이 있으면 허용 안 함으로 철회할 수 있습니다.';
    }
    return '허용 또는 허용 안 함을 선택하여 언제든 변경할 수 있습니다.';
  }
  function selectedChoice(value) { return configured && !privacyBlocked && choice()===value; }
  function denyDisabled() { return (!configured || privacyBlocked) && choice()!=='granted'; }
  function updateUI() {
    const status = document.getElementById('academyAnalyticsStatus');
    if (status) status.textContent = consentStatus();
    const help = document.getElementById('academyAnalyticsHelp');
    if (help) help.textContent = consentHelp();
    const allow = document.getElementById('academyAnalyticsAllow');
    if (allow) { allow.disabled = !configured || privacyBlocked; allow.setAttribute('aria-pressed', String(selectedChoice('granted'))); }
    const deny = document.getElementById('academyAnalyticsDeny');
    if (deny) { deny.disabled = denyDisabled(); deny.setAttribute('aria-pressed', String(selectedChoice('denied'))); }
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
    return '<details class="settings-info-row"><summary id="academyAnalyticsTitle"><span>개인정보 및 이용 통계</span></summary><div class="settings-info-body"><p id="academyAnalyticsStatus" class="academy-analytics-status" role="status">'+consentStatus()+'</p><p id="academyAnalyticsHelp" class="muted">'+consentHelp()+'</p><p>Google Analytics로 방문·설치 감지·이용 시간·학습 활동 및 문항별 정오답 여부를 선택적으로 수집합니다. 동의하지 않아도 학습할 수 있습니다.</p><div class="academy-analytics-choices"><button type="button" id="academyAnalyticsAllow" aria-pressed="'+selectedChoice('granted')+'" '+(!configured||privacyBlocked?'disabled':'')+' onclick="AcademyAnalytics.consent(\'granted\')">허용</button><button type="button" id="academyAnalyticsDeny" aria-pressed="'+selectedChoice('denied')+'" '+(denyDisabled()?'disabled':'')+' onclick="AcademyAnalytics.consent(\'denied\')">허용 안 함</button></div><p>설정에서 언제든 변경할 수 있습니다. 이메일, 노트, 검색어, 번역 원문, 선택한 답안은 직접 전송하지 않습니다. 브라우저 식별 쿠키가 사용될 수 있으며 이미 전송된 기록은 소급 삭제되지 않습니다.</p><button type="button" class="academy-preview-link" onclick="AcademyAnalytics.previewNotice()">동의 안내 미리보기 <span aria-hidden="true">›</span></button><p><a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google 개인정보처리방침</a></p></div></details>';
  }
  // First-visit bilingual notice. Analytics remains optional and the existing choice is preserved.
  const suppressedViews = new Set(['settings','bankSession','legacyQuestion','legacyMock']);
  let dismissedForPage = false, noticeLanguage = 'en';
  const noticeCopy = {
    en: {
      title: 'Before you start',
      intro: 'SSS Robotics Academy is an independent learning platform for robotics and artificial intelligence. It is not an official NVIDIA service.',
      purpose: 'With your consent, we use Google Analytics to understand how our academy is used and improve our educational content and learning experience.',
      optional: 'Analytics is optional. You can learn without sharing statistics and change your preference at any time in Settings.',
      details: 'Data & privacy details',
      data: 'Usage statistics may include visits, app installation events when supported, launches in installed-app mode, engagement time, learning activity and whether submitted answers are correct. Google Analytics may also use device information, browser identifiers and cookies. We do not intentionally send your email, notes, search terms, translation text or selected answer text. Previously transmitted data is not erased by opting out.',
      privacy: 'Google Privacy Policy',
      accept: 'Agree & Continue',
      decline: 'Continue without analytics'
    },
    ko: {
      title: '시작하기 전에',
      intro: 'S급로봇연구소 아카데미는 로보틱스 및 인공지능 기술 학습을 위한 독립 교육 플랫폼이며, NVIDIA 공식 서비스가 아닙니다.',
      purpose: '더 나은 교육 콘텐츠와 학습 환경을 제공하기 위해 이용자 동의하에 Google Analytics를 활용한 이용 및 학습 통계를 수집합니다.',
      optional: '통계 제공은 선택 사항입니다. 동의하지 않아도 학습할 수 있으며, 설정에서 언제든 변경할 수 있습니다.',
      details: '수집 항목 및 개인정보 안내',
      data: '수집 항목에는 방문, 지원되는 환경에서의 앱 설치 이벤트, 설치형 앱 실행, 이용 시간, 학습 활동 및 제출 문항별 정오답 여부가 포함될 수 있습니다. Google Analytics는 기기 정보, 브라우저 식별자 및 쿠키도 사용할 수 있습니다. 이메일, 노트, 검색어, 번역 원문 및 선택한 답안 내용은 의도적으로 전송하지 않습니다. 동의를 철회해도 이미 전송된 데이터는 소급 삭제되지 않습니다.',
      privacy: 'Google 개인정보처리방침',
      accept: '동의하고 계속',
      decline: '통계 제공 없이 시작'
    }
  };
  function removeNotice() {
    const dialog = document.getElementById('academyAnalyticsNotice');
    if (!dialog) return;
    if (dialog.open && typeof dialog.close === 'function') dialog.close();
    dialog.remove();
  }
  function renderNotice(dialog) {
    const t = noticeCopy[noticeLanguage];
    dialog.lang = noticeLanguage;
    const isPreview = dialog.dataset.preview === 'true';
    const previewLabel = noticeLanguage === 'en' ? 'Preview only · Your consent settings will not change.' : '미리보기 전용 · 실제 동의 설정은 변경되지 않습니다.';
    dialog.innerHTML = (isPreview ? '<p class="academy-consent-preview-label" role="status">'+previewLabel+'</p>' : '') + '<div class="academy-consent-head"><span class="academy-consent-brand">SSS ROBOTICS ACADEMY</span><div class="academy-consent-languages" role="group" aria-label="Language / 언어"><button type="button" data-notice-lang="en" lang="en" aria-pressed="'+(noticeLanguage==='en')+'">EN</button><button type="button" data-notice-lang="ko" lang="ko" aria-label="한국어" aria-pressed="'+(noticeLanguage==='ko')+'">KR</button></div></div><h2 id="academyAnalyticsNoticeTitle" tabindex="-1">'+t.title+'</h2><div class="academy-consent-copy"><p>'+t.intro+'</p><p>'+t.purpose+'</p><p>'+t.optional+'</p><details><summary>'+t.details+'</summary><p>'+t.data+'</p><a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">'+t.privacy+'</a></details></div><div class="academy-consent-actions"><button class="academy-consent-decline" type="button" data-analytics-choice="denied">'+t.decline+'</button><button class="academy-consent-accept" type="button" data-analytics-choice="granted">'+t.accept+'</button></div>';
    dialog.querySelectorAll('[data-notice-lang]').forEach(button => button.addEventListener('click', () => {
      noticeLanguage = button.dataset.noticeLang === 'ko' ? 'ko' : 'en';
      renderNotice(dialog);
      dialog.querySelector('[data-notice-lang="'+noticeLanguage+'"]')?.focus({preventScroll:true});
    }));
    dialog.querySelectorAll('[data-analytics-choice]').forEach(button => button.addEventListener('click', () => {
      if (!isPreview) {
        dismissedForPage = true;
        consent(button.dataset.analyticsChoice);
      }
      removeNotice();
    }));
  }
  function notice() {
    if (document.getElementById('academyAnalyticsNotice')?.dataset.preview === 'true') return;
    if (!configured || privacyBlocked || choice() || dismissedForPage || suppressedViews.has(history.state?.view) || document.querySelector('.quiz-session')) {
      removeNotice();
      return;
    }
    openNotice(false);
  }
  function previewNotice() { openNotice(true); }
  function openNotice(preview) {
    if (document.getElementById('academyAnalyticsNotice') || !document.getElementById('app') || document.querySelector('dialog[open]')) return;
    noticeLanguage = /^ko(?:-|$)/i.test(navigator.language || navigator.languages?.[0] || '') ? 'ko' : 'en';
    const dialog = document.createElement('dialog');
    dialog.dataset.preview = String(preview);
    dialog.id = 'academyAnalyticsNotice';
    dialog.className = 'academy-study-consent';
    dialog.setAttribute('aria-labelledby','academyAnalyticsNoticeTitle');
    renderNotice(dialog);
    dialog.addEventListener('cancel', event => {
      event.preventDefault();
      // Escape dismisses this invitation without granting or recording consent.
      if (!preview) dismissedForPage = true;
      removeNotice();
    });
    document.body.append(dialog);
    if (typeof dialog.showModal === 'function') {
      try { dialog.showModal(); dialog.querySelector('h2')?.focus({preventScroll:true}); return; } catch {}
    }
    // Older embedded browsers: keep the invitation usable without trapping the learner.
    dialog.setAttribute('open','');
    dialog.setAttribute('role','dialog');
    dialog.classList.add('academy-consent-fallback');
  }
  function init() {
    start(); notice();
    document.addEventListener('close', () => setTimeout(notice,0), true);
    // Route hooks run before some screens finish rendering; recheck after navigation settles.
    document.addEventListener('click', () => setTimeout(notice,0));
    window.addEventListener('appinstalled', () => { if (!installed && track('pwa_install_detected')) installed = true; });
    window.addEventListener('popstate', () => setTimeout(route,0));
    window.addEventListener('pageshow', () => { route(); detectLaunch(); });
    window.addEventListener('storage', e => { if (e.key === consentKey || e.key === null || e.key === 'sss-academy-reset-epoch') { if (enabled()) start(); else window['ga-disable-' + MEASUREMENT_ID] = true; updateUI(); } });
    window.matchMedia?.('(display-mode: standalone)')?.addEventListener?.('change',detectLaunch);
  }
  window.AcademyAnalytics = Object.freeze({init,route,track,consent,settingsCard,previewNotice});
})();
