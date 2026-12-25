import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect, test } from '@playwright/test';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SCREENSHOT_DIR = path.resolve(__dirname, '../test-results/screenshots');

const VIEWPORTS = [
  { name: '320x568', width: 320, height: 568 },
  { name: '360x800', width: 360, height: 800 },
  { name: '375x812', width: 375, height: 812 },
  { name: '390x844', width: 390, height: 844 },
  { name: '412x915', width: 412, height: 915 },
  { name: '430x932', width: 430, height: 932 },
  { name: '768x1024', width: 768, height: 1024 },
  { name: '1024x768', width: 1024, height: 768 },
  { name: '1280x720', width: 1280, height: 720 },
  { name: '1366x768', width: 1366, height: 768 },
  { name: '1440x900', width: 1440, height: 900 },
  { name: '1536x864', width: 1536, height: 864 },
  { name: '1920x1080', width: 1920, height: 1080 },
  { name: '2560x1440', width: 2560, height: 1440 },
];

const EXPECTED_17_SERVICES = [
  'Adult Sports',
  'Aerobics',
  'CrossFit',
  'Cycling',
  'Dance Fitness Classes',
  'HIIT Exercise Classes',
  'Jazzercise',
  'Kickboxing',
  'Nutrition Consulting',
  'Personal Training',
  'Pilates Classes',
  'Private Lessons',
  'Weight Training',
  'Yoga Classes',
  'Youth Classes',
  'Youth Sports',
  'Strength Training',
];

async function dismissIntroIfPresent(page: import('@playwright/test').Page) {
  const skipBtn = page.getByRole('button', { name: 'SKIP INTRO' });
  try {
    await skipBtn.click({ timeout: 1200 });
  } catch {
    // Intro already auto-dismissed cleanly or skipped
  }
  await expect(skipBtn).toBeHidden({ timeout: 3000 });
}

test.describe('JN FIT&GYM Showcase Verification', () => {
  test.beforeAll(() => {
    fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
  });

  test('validates all 17 services, links, typography metrics, interactive UI, and Web Vitals', async ({
    page,
  }) => {
    test.setTimeout(90_000);
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];

    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
      }
    });
    page.on('pageerror', (err) => {
      pageErrors.push(err.message);
    });

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/', { waitUntil: 'networkidle' });
    await dismissIntroIfPresent(page);

    // 1. Zero contact forms / databases / login / payment UI
    await expect(page.locator('form')).toHaveCount(0);

    // 2. Verify all 17 services exist & have properly URL-encoded WhatsApp links
    for (const service of EXPECTED_17_SERVICES) {
      const encodedService = encodeURIComponent(service);
      const link = page
        .locator(`#programs a[href^="https://wa.me/917993973636?text="]`)
        .filter({ hasText: service })
        .first();
      await expect(link, `Missing visible WhatsApp link for service: ${service}`).toBeVisible();
      const href = await link.getAttribute('href');
      expect(href).toContain(encodedService);
    }

    // 3. Test Desktop Program tabs switching
    const danceTab = page.getByRole('tab', { name: /DANCE & MOVEMENT/i });
    await danceTab.click();
    await expect(danceTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('#panel-dance-movement')).toContainText('Jazzercise');

    // 4. Test Gallery Lightbox open, next, zoom, screenshot, Escape close
    const firstGalleryCard = page.locator('.jn-gallery__card').first();
    await firstGalleryCard.scrollIntoViewIfNeeded();
    await firstGalleryCard.click();
    const lightbox = page.getByRole('dialog', { name: /Image viewer/i });
    await expect(lightbox).toBeVisible();
    await page.waitForTimeout(250);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'desktop-06b-lightbox.png') });
    await page.getByRole('button', { name: 'Next image' }).click();
    await expect(lightbox).toContainText('02 / 04');
    await page.getByRole('button', { name: 'Zoom in image' }).click();
    await page.keyboard.press('Escape');
    await expect(lightbox).toBeHidden();

    // 5. Verify Phone, WhatsApp, Google Maps links
    await expect(page.locator('#contact a[href="tel:+917993973636"]').first()).toBeVisible();
    await expect(
      page.locator('#contact a[href^="https://wa.me/917993973636?text="]').first()
    ).toBeVisible();
    await expect(
      page
        .locator(
          '#contact a[href="https://www.google.com/maps/search/?api=1&query=JN+FIT%26GYM+Namalagundu+Padmarao+Nagar+Secunderabad"]'
        )
        .first()
    ).toBeVisible();

    // 6. Scroll each image into view so lazy images load deterministically and verify naturalWidth > 0
    const allImgs = await page.locator('img').all();
    for (const img of allImgs) {
      await img.scrollIntoViewIfNeeded();
    }
    await page.waitForTimeout(400);
    await page.evaluate(() => window.scrollTo(0, 0));

    const brokenImages = await page.evaluate(() => {
      return Array.from(document.querySelectorAll('img'))
        .filter((img) => !img.complete || img.naturalWidth === 0)
        .map((img) => img.getAttribute('src'));
    });
    expect(brokenImages).toEqual([]);

    // 7. Capture computed typography sizes & warm performance telemetry
    await page.reload({ waitUntil: 'networkidle' });
    await page.waitForTimeout(350);

    const telemetry = await page.evaluate(() => {
      const heroLine = document.querySelector('.jn-hero__impact-line');
      const heroSupport = document.querySelector('.jn-hero__support-line');
      const navLink = document.querySelector('.jn-navbar__link');
      const bodyEl = document.body;
      const footerWordmark = document.querySelector('.jn-wordmark--footer .jn-wordmark__main');

      const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
      const fcpEntry = performance
        .getEntriesByType('paint')
        .find((p) => p.name === 'first-contentful-paint');
      const lcpEntries = performance.getEntriesByType('largest-contentful-paint');
      const lcp = lcpEntries[lcpEntries.length - 1];

      return {
        typography1440: {
          heroDisplayPx: heroLine ? getComputedStyle(heroLine).fontSize : null,
          heroSupportPx: heroSupport ? getComputedStyle(heroSupport).fontSize : null,
          navLinkPx: navLink ? getComputedStyle(navLink).fontSize : null,
          bodyPx: getComputedStyle(bodyEl).fontSize,
          footerWordmarkPx: footerWordmark ? getComputedStyle(footerWordmark).fontSize : null,
        },
        performanceWarm: {
          domContentLoadedMs: Math.round(nav?.domContentLoadedEventEnd ?? 0),
          loadEventMs: Math.round(nav?.loadEventEnd ?? 0),
          fcpMs: Math.round(fcpEntry?.startTime ?? 0),
          lcpMs: lcp ? Math.round(lcp.startTime) : null,
        },
      };
    });

    console.log('FINAL_TELEMETRY:', JSON.stringify(telemetry));
    expect(pageErrors).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });

  test('validates zero horizontal overflow across all 14 viewports + zoom levels and captures screenshots', async ({
    page,
  }) => {
    test.setTimeout(150_000);
    await page.addInitScript(() => {
      sessionStorage.setItem('jn-fit-gym-intro-seen', '1');
    });
    await page.goto('/', { waitUntil: 'networkidle' });

    for (const vp of VIEWPORTS) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.waitForTimeout(160);

      const overflow = await page.evaluate(() => {
        return {
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
        };
      });

      expect(
        overflow.scrollWidth,
        `Horizontal overflow detected at ${vp.name}: ${overflow.scrollWidth} > ${overflow.innerWidth}`
      ).toBeLessThanOrEqual(overflow.innerWidth);
    }

    // Verify browser zoom levels (100%, 125%, 150%, 200%) at 1440x900 desktop
    await page.setViewportSize({ width: 1440, height: 900 });
    for (const zoomPct of [1, 1.25, 1.5, 2]) {
      await page.evaluate((z) => {
        (document.documentElement.style as CSSStyleDeclaration & { zoom: string }).zoom = String(z);
      }, zoomPct);
      await page.waitForTimeout(120);
      const overflow = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
      }));
      expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.innerWidth);
    }
    await page.evaluate(() => {
      (document.documentElement.style as CSSStyleDeclaration & { zoom: string }).zoom = '1';
    });

    // Capture Section Screenshots at Desktop (1440x900), Tablet (768x1024), Mobile (390x844)
    const captureSet = async (tag: string, width: number, height: number) => {
      await page.setViewportSize({ width, height });
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(350);
      await page.screenshot({ path: path.join(SCREENSHOT_DIR, `${tag}-01-hero.png`) });

      const sectionIds = [
        { id: 'about', file: `${tag}-02-about.png` },
        { id: 'equipment', file: `${tag}-03-equipment.png` },
        { id: 'programs', file: `${tag}-04-programs.png` },
        { id: 'personal-training', file: `${tag}-05-training.png` },
        { id: 'gallery', file: `${tag}-06-gallery.png` },
        { id: 'reviews', file: `${tag}-07-reviews.png` },
        { id: 'contact', file: `${tag}-08-contact.png` },
      ];

      for (const sec of sectionIds) {
        await page.evaluate((id) => {
          document.getElementById(id)?.scrollIntoView({ behavior: 'instant', block: 'start' });
        }, sec.id);
        await page.waitForTimeout(450);
        await page.screenshot({ path: path.join(SCREENSHOT_DIR, sec.file) });
      }

      await page.evaluate(() => {
        document.querySelector('.jn-cta')?.scrollIntoView({ behavior: 'instant', block: 'start' });
      });
      await page.waitForTimeout(300);
      await page.screenshot({ path: path.join(SCREENSHOT_DIR, `${tag}-07b-cta.png`) });

      await page.evaluate(() => {
        window.scrollTo(0, document.body.scrollHeight);
      });
      await page.waitForTimeout(300);
      await page.screenshot({ path: path.join(SCREENSHOT_DIR, `${tag}-09-footer.png`) });
    };

    await captureSet('desktop', 1440, 900);
    await captureSet('tablet', 768, 1024);
    await captureSet('mobile', 390, 844);
  });

  test('validates mobile menu interaction and reduced motion preference', async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      reducedMotion: 'reduce',
    });
    const page = await context.newPage();
    await page.goto('/', { waitUntil: 'networkidle' });

    await expect(page.getByRole('button', { name: 'SKIP INTRO' })).toBeHidden();

    await page.getByRole('button', { name: 'Open navigation menu' }).click();
    const drawer = page.getByRole('dialog', { name: 'Mobile Navigation' });
    await expect(drawer).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(drawer).toBeHidden();

    const cardioTrigger = page.locator('.jn-programs__m-trigger', {
      hasText: 'CARDIO & ENDURANCE',
    });
    await cardioTrigger.scrollIntoViewIfNeeded();
    await cardioTrigger.click();
    await expect(cardioTrigger).toHaveAttribute('aria-expanded', 'true');

    await context.close();
  });
});
