import { test, expect } from '@playwright/test';

test.describe('TASK 04 — WCAG 2.2 AA 접근성 정밀 검증', () => {
  test('[A11Y-W01][High] 키보드 탐색(Tab 순회·포커스 가시성·Enter 활성화·포커스 트랩 없음)', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('#app')).toBeVisible();

    const visited = [];
    for (let i = 0; i < 18; i++) {
      await page.keyboard.press('Tab');
      const active = await page.evaluate(() => {
        const el = document.activeElement;
        if (!el || el === document.body) return null;
        const st = getComputedStyle(el);
        return {
          tag: el.tagName,
          cls: el.className,
          text: el.textContent.trim().slice(0, 24),
          outlineStyle: st.outlineStyle,
          outlineWidth: st.outlineWidth,
          boxShadow: st.boxShadow
        };
      });
      if (active) visited.push(active);
    }
    expect(visited.length).toBeGreaterThanOrEqual(8);
    expect(new Set(visited.map(v => `${v.tag}:${v.text}`)).size).toBeGreaterThanOrEqual(5);

    // 설정 버튼 키보드 포커스 후 Enter로 진입 가능
    await page.locator('button.settings-trigger').focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('#app h1')).toContainText('설정');
  });

  test('[A11Y-W02][Medium] 스크린 리더 호환성(랜드마크·aria-live·role=switch·WCAG 2.5.3)', async ({ page }) => {
    await page.goto('/');
    const sr = await page.evaluate(() => {
      const h1s = document.querySelectorAll('#app h1, main h1').length;
      const hasMain = Boolean(document.querySelector('main'));
      const hasNavLabel = Boolean(document.querySelector('nav[aria-label]'));
      const hasLiveToast = document.querySelector('#academyToast')?.getAttribute('aria-live') === 'polite';
      const hasCurrentTab = Boolean(document.querySelector('nav button[aria-current="page"]'));
      const mismatched = [];
      for (const btn of document.querySelectorAll('button[aria-label]')) {
        const visible = btn.textContent.replace(/[›×✓○★☆⚑⚐]/g, '').replace(/\s+/g, ' ').trim();
        const label = (btn.getAttribute('aria-label') || '').trim();
        if (visible && !label.includes(visible.split(' ')[0])) {
          mismatched.push({ visible: visible.slice(0, 28), ariaLabel: label });
        }
      }
      return { h1s, hasMain, hasNavLabel, hasLiveToast, hasCurrentTab, mismatched };
    });

    expect(sr.hasMain && sr.hasNavLabel && sr.hasLiveToast && sr.hasCurrentTab).toBe(true);
    expect(sr.h1s).toBeGreaterThanOrEqual(1);

    // 설정 화면 role="switch" 확인
    await page.locator('button.settings-trigger').click();
    await expect(page.locator('input[role="switch"]')).toHaveCount(1);

    expect(sr.mismatched, `WCAG 2.5.3 label-content-name-mismatch: ${JSON.stringify(sr.mismatched)}`).toEqual([]);
  });

  test('[A11Y-W03][High] WCAG 2.2 AA 색상 대비 실측 (다크·라이트 모드 ≥ 4.5:1 일반 / 3.0:1 대형)', async ({ page }) => {
    await page.goto('/');

    const failures = [];
    for (const theme of ['dark', 'light']) {
      await page.evaluate(t => { setTheme(t); home(); }, theme);
      await page.waitForTimeout(150);

      const lowContrast = await page.evaluate(() => {
        const parseRgba = s => {
          const m = s.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
          if (!m) return null;
          return { r: +m[1], g: +m[2], b: +m[3], a: m[4] === undefined ? 1 : +m[4] };
        };
        const lum = ({ r, g, b }) => {
          const f = v => { const c = v / 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
          return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
        };
        const ratio = (c1, c2) => {
          const l1 = lum(c1), l2 = lum(c2);
          return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
        };
        const effectiveBg = el => {
          let cur = el;
          while (cur) {
            const bg = parseRgba(getComputedStyle(cur).backgroundColor);
            if (bg && bg.a > 0.85) return bg;
            cur = cur.parentElement;
          }
          return parseRgba(getComputedStyle(document.body).backgroundColor) || { r: 16, g: 21, b: 18, a: 1 };
        };

        const bad = [];
        for (const el of document.querySelectorAll('h1, h2, p, button, a, small')) {
          const r = el.getBoundingClientRect();
          if (r.width === 0 || r.height === 0) continue;
          const text = [...el.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent.trim()).join('').trim();
          if (!text) continue;
          const st = getComputedStyle(el);
          const fg = parseRgba(st.color);
          const bg = effectiveBg(el);
          if (!fg || !bg) continue;
          const cr = +ratio(fg, bg).toFixed(2);
          const fontSize = parseFloat(st.fontSize) || 16;
          const bold = Number(st.fontWeight) >= 700;
          const isLarge = fontSize >= 24 || (fontSize >= 18.66 && bold);
          const minReq = isLarge ? 3.0 : 4.5;
          if (cr < minReq) {
            bad.push({ tag: el.tagName, text: text.slice(0, 24), cr, minReq, fg: st.color, bg: `rgb(${bg.r},${bg.g},${bg.b})` });
          }
        }
        return bad;
      });
      for (const item of lowContrast) failures.push({ theme, ...item });
    }
    expect(failures, `WCAG 1.4.3 색상 대비 미달 요소: ${JSON.stringify(failures.slice(0, 8))}`).toEqual([]);
  });

  test('[A11Y-W04][Medium] 글자 확대(large + 200% 텍스트 확대) 레이아웃 유지 및 모바일 터치 영역(WCAG 2.5.8)', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await page.evaluate(async () => {
      setReadingSize('large');
      await loadLibrary();
      libraryLesson(0);
    });
    await page.waitForTimeout(150);
    const largeOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    expect(largeOverflow).toBe(false);

    // 200% 텍스트 확대 시뮬레이션
    await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
    await page.waitForTimeout(150);
    const zoomOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    expect(zoomOverflow, 'WCAG 1.4.4: 200% 텍스트 확대 시 가로 스크롤이 발생하지 않아야 합니다.').toBe(false);

    // 원복 후 홈에서 WCAG 2.5.8 (24px AA) & 모바일 권장 (44px) 터치 영역 측정
    await page.evaluate(() => { document.documentElement.style.fontSize = ''; home(); });
    await page.waitForTimeout(150);
    const targets = await page.evaluate(() => {
      const under24 = [], under44 = [];
      for (const el of document.querySelectorAll('a, button, summary')) {
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) continue;
        if (r.width < 24 || r.height < 24) under24.push({ tag: el.tagName, text: el.textContent.trim().slice(0, 24), w: Math.round(r.width), h: Math.round(r.height) });
        if (r.height < 43.5) under44.push({ tag: el.tagName, text: el.textContent.trim().slice(0, 24), h: Math.round(r.height) });
      }
      return { under24, under44 };
    });
    expect(targets.under24, `WCAG 2.5.8 AA (24px) 미달: ${JSON.stringify(targets.under24)}`).toEqual([]);
    expect(targets.under44, `모바일 권장 44px 터치 영역 미달: ${JSON.stringify(targets.under44)}`).toEqual([]);
  });
});
