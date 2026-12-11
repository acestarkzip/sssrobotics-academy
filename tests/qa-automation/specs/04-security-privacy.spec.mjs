import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '../../..');

test.describe('TASK 05 — 보안 및 개인정보 보호 자동 검증', () => {
  test('[SEC-01][Critical] XSS 및 악성 입력값 주입 방어 (DOM 실행 0건)', async ({ page }) => {
    await page.goto('/');
    const xssResult = await page.evaluate(async () => {
      window.__xssExecuted = false;
      const mdOut = resourceMarkup(
        '<script>window.__xssExecuted=true</script><img src=x onerror="window.__xssExecuted=true">[x](javascript:window.__xssExecuted=true)'
      );
      const container = document.createElement('div');
      container.innerHTML = mdOut;
      document.body.appendChild(container);

      const cleaned = cleanState({
        bookmarks: ['<img src=x onerror=alert(1)>', 'Q-D1-001'],
        notes: { 'L-D1-01': '<svg onload="window.__xssExecuted=true">', constructor: 'polluted' },
        expressions: [{ text: '<script>x</script>', question: 'L-D1-01', created: Date.now(), source: 'a', ko: 'b' }]
      });
      return {
        executed: window.__xssExecuted,
        hasUnsafeTags: /<(?:script|img|svg|iframe|a)\b/i.test(mdOut),
        bookmarks: cleaned.bookmarks,
        polluted: Object.hasOwn(cleaned.notes, 'constructor')
      };
    });
    expect(xssResult.executed).toBe(false);
    expect(xssResult.hasUnsafeTags).toBe(false);
    expect(xssResult.bookmarks).toEqual(['Q-D1-001']);
    expect(xssResult.polluted).toBe(false);
  });

  test('[SEC-02][Critical] 프런트엔드·백엔드 비밀키 및 관리자 이메일 노출 스캔', async () => {
    const files = [
      'index.html', 'pwa.js', 'sw.js', 'cloud-config.js', 'account-sync.js', 'data.js',
      'backend/feedback/worker.mjs', 'backend/translate/worker.mjs'
    ].filter(f => fs.existsSync(path.join(REPO_ROOT, f)));

    const patterns = [
      /re_[A-Za-z0-9_]{20,}/,
      /ghp_[A-Za-z0-9]{20,}/,
      /gho_[A-Za-z0-9]{20,}/,
      /AKIA[0-9A-Z]{16}/,
      /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/,
      /service_role/i
    ];
    const leaks = [];
    for (const f of files) {
      const content = fs.readFileSync(path.join(REPO_ROOT, f), 'utf8');
      for (const pat of patterns) {
        if (pat.test(content)) leaks.push(`${f}:${pat}`);
      }
    }
    const cloudCfg = fs.readFileSync(path.join(REPO_ROOT, 'cloud-config.js'), 'utf8');
    expect(cloudCfg).not.toContain('RESEND_API_KEY');
    expect(cloudCfg).not.toContain('acestark.zip@gmail.com');
    expect(leaks).toEqual([]);
  });

  test('[SEC-03][High] 개인정보(선택 문장) 서버 전송 동의 거부 시 네트워크 요청 0건', async ({ page }) => {
    let sentRequests = 0;
    await page.route('**/translate', async route => {
      sentRequests++;
      await route.abort();
    });
    await page.addInitScript(() => {
      try { delete globalThis.Translator; } catch {}
    });
    page.on('dialog', async d => d.dismiss());

    await page.goto('/');
    await page.evaluate(async () => {
      localStorage.removeItem('sss-academy-server-translation-consent');
      await loadBank();
      startBank(false, 'D1');
      wordSelection = { text: 'private user phrase', question: 'Q-D1-001', source: 'private user phrase', ko: '', created: Date.now(), timed: false };
      await showSelectedWord(false);
    });

    await expect(page.locator('#wordMachineResult')).toContainText('취소');
    expect(sentRequests).toBe(0);
    const consent = await page.evaluate(() => serverTranslationConsent());
    expect(consent).toBe(false);
  });

  test('[SEC-04][High] 피드백·번역 Worker CORS, Rate-Limit(429) 및 입력 크기 제한 검증', async () => {
    const fbWorker = (await import(path.join(REPO_ROOT, 'backend/feedback/worker.mjs'))).default;
    const okRate = { limit: async () => ({ success: true }) };
    const hitRate = { limit: async () => ({ success: false }) };
    const fbEnv = {
      RESEND_API_KEY: 'dummy',
      FEEDBACK_FROM: 'Academy <no-reply@example.com>',
      FEEDBACK_TO: 'admin@example.com',
      FEEDBACK_IP_LIMIT: okRate,
      FEEDBACK_GLOBAL_LIMIT: okRate
    };
    const mkFb = (body, origin = 'https://academy.sssrobotics.com') =>
      new Request('https://worker.invalid/feedback', {
        method: 'POST',
        headers: { Origin: origin, 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
    expect((await fbWorker.fetch(mkFb({ category: '앱 오류', message: '테스트' }, 'https://evil.example'), fbEnv)).status).toBe(403);
    expect((await fbWorker.fetch(mkFb({ category: '앱 오류', message: '테스트' }), { ...fbEnv, FEEDBACK_IP_LIMIT: hitRate })).status).toBe(429);
    expect((await fbWorker.fetch(mkFb({ category: '앱 오류', message: 'x'.repeat(5000) }), fbEnv)).status).toBe(400);

    const trPath = path.join(REPO_ROOT, 'backend/translate/worker.mjs');
    if (fs.existsSync(trPath)) {
      const trWorker = (await import(trPath)).default;
      const trEnv = { TRANSLATE_IP_LIMIT: okRate, TRANSLATE_GLOBAL_LIMIT: okRate };
      const mkTr = (body, origin = 'https://academy.sssrobotics.com') =>
        new Request('https://worker.invalid/translate', {
          method: 'POST',
          headers: { Origin: origin, 'Content-Type': 'application/json' },
          body: JSON.stringify(body)
        });
      expect((await trWorker.fetch(mkTr({ text: 'Stage', source: 'en', target: 'ko' }, 'https://evil.example'), trEnv)).status).toBe(403);
      expect((await trWorker.fetch(mkTr({ text: 'Stage', source: 'en', target: 'ko', timed: true }), trEnv)).status).toBe(403);
      expect((await trWorker.fetch(mkTr({ text: 'Stage', source: 'en', target: 'ko' }), { ...trEnv, TRANSLATE_IP_LIMIT: hitRate })).status).toBe(429);
      expect((await trWorker.fetch(mkTr({ text: 'a'.repeat(600), source: 'en', target: 'ko' }), trEnv)).status).toBe(400);
    } else {
      const endpoint = 'https://sss-academy-translate.acestark-zip.workers.dev/translate';
      const post = (body, origin = 'https://academy.sssrobotics.com') =>
        fetch(endpoint, { method: 'POST', headers: { Origin: origin, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      expect((await post({ text: 'Stage', source: 'en', target: 'ko' }, 'https://evil.example')).status).toBe(403);
      expect((await post({ text: 'Stage', source: 'en', target: 'ko', timed: true })).status).toBe(403);
      expect((await post({ text: 'a'.repeat(600), source: 'en', target: 'ko' })).status).toBe(400);
    }
  });
});
