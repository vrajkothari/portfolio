import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';

const require = createRequire(
  path.resolve(process.env.AUDIT_TOOLS_PATH || '/tmp/portfolio-audit', 'package.json')
);
const AxeBuilder = require('@axe-core/playwright').default;
const { chromium, firefox, webkit } = require('playwright-core');
const origin = process.argv[2] || 'http://localhost:3002';
const engine = process.env.TEST_BROWSER || 'chrome';
const browser = await (
  engine === 'firefox' ? firefox : engine === 'webkit' ? webkit : chromium
).launch(
  engine === 'chrome'
    ? {
        executablePath:
          process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
        headless: true,
      }
    : { headless: true }
);
const routes = ['/', '/about', '/education', '/experience', '/projects', '/personal', '/resume'];
const context = await browser.newContext({ reducedMotion: 'reduce' });
const results = [];
const titles = new Set();
await mkdir('artifacts', { recursive: true });
try {
  for (const route of routes) {
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => {
      if (m.type() === 'error') errors.push(m.text());
    });
    page.on('response', (r) => {
      if (r.status() >= 400) errors.push(r.url() + ':' + r.status());
    });
    assert.equal((await page.goto(origin + route, { waitUntil: 'networkidle' })).status(), 200);
    assert.equal((await page.reload({ waitUntil: 'networkidle' })).status(), 200);
    const title = await page.title();
    assert(!titles.has(title));
    titles.add(title);
    assert.equal(await page.locator('h1').count(), 1);
    assert(await page.locator('meta[name="description"]').getAttribute('content'));
    assert.equal(await page.locator('meta[property="og:title"]').getAttribute('content'), title);
    assert.equal(
      await page.locator('meta[name="twitter:card"]').getAttribute('content'),
      'summary_large_image'
    );
    JSON.parse(await page.locator('script[type="application/ld+json"]').innerText());
    for (const width of [320, 390, 768, 1024, 1440, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      assert(
        (await page.evaluate(() => document.documentElement.scrollWidth)) <= width,
        route + ' overflow at ' + width
      );
    }
    await page.setViewportSize({ width: 390, height: 900 });
    await page.getByRole('button', { name: 'Menu', exact: true }).click();
    await page.keyboard.press('Escape');
    assert(
      await page
        .getByRole('button', { name: 'Menu', exact: true })
        .evaluate((e) => e === document.activeElement)
    );
    await page.getByRole('button', { name: 'Menu', exact: true }).click();
    await page.getByRole('navigation').getByRole('link', { name: 'Projects', exact: true }).click();
    assert.equal(
      await page.getByRole('button', { name: 'Menu', exact: true }).getAttribute('aria-expanded'),
      'false'
    );
    await page.waitForURL(new URL('/projects', origin).href);
    await page.getByRole('heading', { name: 'My Projects', exact: true }).waitFor();
    await page.waitForLoadState('networkidle');
    await page.goto(origin + route, { waitUntil: 'networkidle' });
    if (route === '/projects') {
      for (const [name, n] of [
        ['Robotics', 1],
        ['AI/LLM', 2],
        ['Machine Learning', 1],
        ['All', 7],
      ]) {
        await page.getByRole('button', { name, exact: true }).click();
        assert((await page.getByRole('status').innerText()).startsWith(n + ' projects'));
      }
      const summary = page.getByText('Engineering notes', { exact: true }).first();
      await summary.click();
      assert(await summary.evaluate((e) => e.parentElement.open));
      assert.equal(
        await page
          .getByRole('link', { name: /View Machine Learning.*repository/ })
          .getAttribute('href'),
        'https://github.com/vrajkothari/ML_brain_tumor_detection'
      );
    }
    if (route === '/resume') {
      assert.equal(await page.locator('a[download]').count(), 2);
      assert.equal(
        await page.getByRole('region', { name: 'PDF resumes' }).locator('article').count(),
        2
      );
    }
    await page.setViewportSize({ width: 1440, height: 900 });
    const axe = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
      .analyze();
    assert.equal(axe.violations.length, 0, JSON.stringify(axe.violations.map((v) => v.id)));
    assert.deepEqual(errors, []);
    await page.screenshot({
      path: `artifacts/${engine}-${route === '/' ? 'home' : route.slice(1)}.png`,
    });
    results.push({ route, title, widths: 6, errors, axeViolations: 0 });
    console.log(engine, route, 'passed');
    await page.close();
  }
  const p = await context.newPage();
  await p.goto(origin + '/');
  await p.keyboard.press(engine === 'webkit' ? 'Alt+Tab' : 'Tab');
  assert.equal(await p.evaluate(() => document.activeElement.textContent), 'Skip to content');
  await p.keyboard.press('Enter');
  assert.equal(await p.evaluate(() => document.activeElement.id), 'main-content');
  const nojs = await browser.newContext({ javaScriptEnabled: false });
  const nj = await nojs.newPage();
  for (const route of routes) {
    await nj.goto(origin + route);
    assert(await nj.locator('h1').isVisible());
    assert.equal(await nj.locator('[style*="opacity:0"]').count(), 0);
  }
  await nojs.close();
  for (const pathname of [
    '/private/Vraj_Kothari_Resume_BSMS.pdf',
    '/private/Vraj_Kothari_Resume_NG.pdf',
    '/resume.pdf',
    '/build/routes/resume-VNB7F5DM.js',
    '/missing-page',
  ]) {
    const response = await context.request.get(origin + pathname);
    assert([403, 404].includes(response.status()), pathname);
  }
  for (const pathname of ['/robots.txt', '/sitemap.xml', '/favicon.ico', '/social-preview.png'])
    assert.equal((await context.request.get(origin + pathname)).status(), 200);
  await writeFile(`artifacts/regression-${engine}.json`, JSON.stringify(results, null, 2));
  console.log(
    engine,
    'all routes, hydration, refresh, filters, notes, privacy, keyboard, no-JS and SEO passed'
  );
} finally {
  await browser.close();
}
