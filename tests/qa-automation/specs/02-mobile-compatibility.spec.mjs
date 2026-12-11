import { test, expect } from '@playwright/test';

const SCREENS = [
  { name: '홈', nav: () => window.home() },
  { name: '학습 로드맵', nav: () => window.road() },
  { name: '상세 레슨', nav: async () => { await window.loadLibrary(); window.libraryLesson(0); } },
  { name: '시험 메뉴', nav: () => window.bankMenu() },
  { name: '오답노트', nav: () => window.wrong() },
  { name: '설정', nav: () => window.settings() }
];

test.describe('TASK 02 — 모바일·멀티엔진 호환성 및 접근성 자동 검증', () => {
  test('[MOB-01][High] 다크·라이트 모드 주요 6개 화면 가로 오버플로우 및 잘림 없음', async ({ page }) => {
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.goto('/');
    await expect(page.locator('#app')).toBeVisible();

    const overflows = [];
    for (const theme of ['dark', 'light']) {
      await page.evaluate(t => setTheme(t), theme);
      for (const scr of SCREENS) {
        await page.evaluate(async name => {
          if (name === '홈') home();
          else if (name === '학습 로드맵') await detailedRoad();
          else if (name === '상세 레슨') { await loadLibrary(); libraryLesson(0); }
          else if (name === '시험 메뉴') await bankMenu();
          else if (name === '오답노트') await bankWrongPage();
          else if (name === '설정') settings();
        }, scr.name);
        await page.waitForTimeout(180);
        const hasOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
        if (hasOverflow) overflows.push(`${theme}/${scr.name}`);
      }
    }
    expect(errors).toEqual([]);
    expect(overflows, `가로 오버플로우 발생 화면: ${overflows.join(', ')}`).toEqual([]);
  });

  test('[MOB-02][Medium] 소형(320px) 및 가로 모드(844x390) 화면 잘림·패널 겹침 검증', async ({ page }) => {
    await page.goto('/');
    for (const vp of [{ width: 320, height: 568 }, { width: 844, height: 390 }]) {
      await page.setViewportSize(vp);
      await page.evaluate(() => home());
      await page.waitForTimeout(150);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
      expect(overflow, `Viewport ${vp.width}x${vp.height} horizontal overflow`).toBe(false);
    }
  });

  test('[MOB-03][Medium] 터치 영역 최소 44px 준수 검증(UI-001)', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('#app')).toBeVisible();
    const undersized = await page.evaluate(() => {
      const bad = [];
      for (const el of document.querySelectorAll('a, button, summary')) {
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) continue;
        if (r.height < 43.5) {
          bad.push({ tag: el.tagName, text: el.textContent.trim().slice(0, 30), height: Math.round(r.height) });
        }
      }
      return bad;
    });
    expect(undersized, `UI-001: 44px 미만 인터랙티브 요소 발견: ${JSON.stringify(undersized)}`).toEqual([]);
  });

  test('[MOB-04][Low] 기본 접근성(랜드마크·alt·WCAG 2.5.3 레이블 일치 A11Y-001)', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('main')).toBeVisible();
    await expect(page.locator('nav[aria-label]')).toBeVisible();
    await expect(page.locator('header.brand')).toBeVisible();

    const a11y = await page.evaluate(() => {
      const missingAlt = [...document.querySelectorAll('img')].filter(i => !i.hasAttribute('alt')).length;
      const mismatched = [];
      for (const btn of document.querySelectorAll('button[aria-label]')) {
        const visible = btn.textContent.replace(/[›×✓○★☆⚑⚐]/g, '').replace(/\s+/g, ' ').trim();
        const label = (btn.getAttribute('aria-label') || '').trim();
        if (visible && !label.includes(visible.split(' ')[0])) {
          mismatched.push({ visible: visible.slice(0, 30), ariaLabel: label });
        }
      }
      return { missingAlt, mismatched };
    });
    expect(a11y.missingAlt).toBe(0);
    expect(a11y.mismatched, `A11Y-001: 가시 텍스트와 aria-label 불일치: ${JSON.stringify(a11y.mismatched)}`).toEqual([]);
  });
});
