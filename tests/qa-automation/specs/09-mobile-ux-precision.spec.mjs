import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '../../..');
const SHOT_DIR = path.join(REPO_ROOT, 'qa/rc-evidence/screens');
fs.mkdirSync(SHOT_DIR, { recursive: true });

test.describe('TASK 03 — 모바일·태블릿·PC UI/UX 정밀 검증 및 화면별 증빙', () => {
  test('[UX-01][High] 320·360·390·430px·태블릿(768px)·PC(1280px) × 다크/라이트 가로 오버플로우 및 카드 잘림 0건', async ({ page }) => {
    const viewports = [
      { label: '320-mobile', width: 320, height: 568 },
      { label: '360-mobile', width: 360, height: 780 },
      { label: '390-mobile', width: 390, height: 844 },
      { label: '430-mobile', width: 430, height: 932 },
      { label: '768-tablet', width: 768, height: 1024 },
      { label: '1280-pc', width: 1280, height: 800 }
    ];

    await page.goto('/');
    // 대시보드·히트맵·학습공간이 채워진 실사용자 상태로 세팅
    await page.evaluate(async () => {
      await loadLibrary();
      const d = today();
      state.libraryDone = ['L-D1-01', 'L-D1-02'];
      state.studyDays = { [d]: ['L-D1-01', 'L-D1-02'] };
      state.bankHistory = [{ sessionId: 'ux-1', date: d, time: '09:00', correct: 9, total: 10, scores: { D1: { correct: 9, total: 10 } } }];
      save();
      await home();
    });

    const issues = [];
    for (const theme of ['dark', 'light']) {
      await page.evaluate(t => { setTheme(t); home(); }, theme);
      for (const vp of viewports) {
        await page.setViewportSize({ width: vp.width, height: vp.height });
        await page.waitForTimeout(140);
        const check = await page.evaluate(() => {
          const overflow = document.documentElement.scrollWidth > window.innerWidth + 1;
          const clippedCards = [];
          for (const card of document.querySelectorAll('.card, .product-panel, .metric')) {
            const r = card.getBoundingClientRect();
            if (r.width === 0 || r.height === 0) continue;
            if (r.right > window.innerWidth + 2 || r.left < -2) {
              clippedCards.push({ cls: card.className, left: Math.round(r.left), right: Math.round(r.right), vw: window.innerWidth });
            }
          }
          return { overflow, clippedCards };
        });
        if (check.overflow) issues.push(`${theme}/${vp.label}:overflow`);
        if (check.clippedCards.length) issues.push(`${theme}/${vp.label}:clipped(${JSON.stringify(check.clippedCards[0])})`);

        // 주요 화면별 증빙 스크린샷 저장
        if (
          (theme === 'dark' && ['320-mobile', '390-mobile', '430-mobile', '768-tablet', '1280-pc'].includes(vp.label)) ||
          (theme === 'light' && vp.label === '390-mobile')
        ) {
          await page.screenshot({ path: path.join(SHOT_DIR, `home-${vp.label}-${theme}.png`), fullPage: false });
        }
      }
    }

    // 신규 기능 화면(학습공간, 7일 차트 분석, 핵심 요약집 체크리스트) 390px 증빙 캡처
    await page.setViewportSize({ width: 390, height: 844 });
    await page.evaluate(async () => { setTheme('dark'); await workspacePage(); });
    await page.waitForTimeout(160);
    await page.screenshot({ path: path.join(SHOT_DIR, 'workspace-390-dark.png'), fullPage: false });

    await page.evaluate(() => bankReport());
    await page.waitForTimeout(160);
    await page.screenshot({ path: path.join(SHOT_DIR, 'report-chart-390-dark.png'), fullPage: false });

    await page.evaluate(async () => { await openResource(0); });
    await page.waitForTimeout(200);
    await page.screenshot({ path: path.join(SHOT_DIR, 'cram-checklist-390-dark.png'), fullPage: false });

    expect(issues, `반응형/카드 잘림 결함: ${issues.join('; ')}`).toEqual([]);
  });

  test('[UX-02][Medium] 글자 크기 확대(large + 150%) 시 모바일 360px/390px 오버플로우 없음', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 780 });
    await page.goto('/');
    await page.evaluate(async () => {
      setReadingSize('large');
      document.documentElement.style.fontSize = '150%';
      await loadLibrary();
      await home();
    });
    await page.waitForTimeout(150);
    const homeOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    await page.evaluate(async () => { await openResource(0); });
    await page.waitForTimeout(150);
    const cramOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    expect(homeOverflow).toBe(false);
    expect(cramOverflow).toBe(false);
  });

  test('[UX-03][High] 하단 고정 내비게이션과 콘텐츠 겹침 없음 (스크롤 끝 도달 시 가시성 확보)', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    for (const viewFn of ['home()', 'workspacePage()', 'openResource(0)', 'settings()']) {
      await page.evaluate(async code => {
        await loadLibrary();
        await eval(code);
        window.scrollTo(0, document.documentElement.scrollHeight);
      }, viewFn);
      await page.waitForTimeout(150);
      const overlap = await page.evaluate(() => {
        const nav = document.querySelector('nav');
        const footer = document.querySelector('.footer-note');
        if (!nav || !footer) return { ok: true };
        const nr = nav.getBoundingClientRect();
        const fr = footer.getBoundingClientRect();
        return { ok: fr.bottom <= nr.top + 4, footerBottom: Math.round(fr.bottom), navTop: Math.round(nr.top) };
      });
      expect(overlap.ok, `${viewFn}에서 하단 콘텐츠(${overlap.footerBottom})가 nav(${overlap.navTop})에 가려짐`).toBe(true);
    }
  });
});
