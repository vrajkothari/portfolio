import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';

const require = createRequire(
  path.resolve(process.env.AUDIT_TOOLS_PATH || '/tmp/portfolio-audit', 'package.json')
);
const AxeBuilder = require('@axe-core/playwright').default;
const { chromium, firefox, webkit } = require('playwright-core');
const engine = process.env.TEST_BROWSER || 'chrome';
const browser = await (
  engine === 'webkit' ? webkit : engine === 'firefox' ? firefox : chromium
).launch(
  engine === 'chrome'
    ? {
        executablePath:
          process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
        headless: true,
      }
    : { headless: true }
);
const base = process.argv[2] || 'http://localhost:3002';
await mkdir('artifacts', { recursive: true });
try {
  for (const width of [320, 390, 1440]) {
    const c = await browser.newContext({ viewport: { width, height: 900 } });
    if (engine === 'chrome') await c.grantPermissions(['clipboard-read', 'clipboard-write']);
    const p = await c.newPage();
    const errors = [];
    p.on('pageerror', (e) => errors.push(e.message));
    await p.goto(base, { waitUntil: 'networkidle' });
    const trigger = p.getByRole('button', { name: 'Contact', exact: true });
    await trigger.click();
    const dialog = p.getByRole('dialog', { name: "Let's Connect" });
    assert(await dialog.isVisible());
    assert.equal(
      await p
        .getByRole('button', { name: 'Close contact dialog' })
        .evaluate((e) => e === document.activeElement),
      true
    );
    assert.equal(await dialog.getByLabel('Email address').inputValue(), 'vrjkothari22@gmail.com');
    assert.equal(
      await dialog.getByRole('link', { name: 'Email Me', exact: true }).getAttribute('href'),
      'mailto:vrjkothari22@gmail.com'
    );
    for (const name of ['LinkedIn', 'GitHub'])
      assert(
        (await dialog.getByRole('link', { name, exact: true }).getAttribute('href')).startsWith(
          'https://'
        )
      );
    for (let n = 0; n < 10; n++) {
      await p.keyboard.press('Tab');
      assert(
        await dialog.evaluate((e) => e.contains(document.activeElement)),
        'focus escaped modal'
      );
    }
    if (engine === 'chrome') {
      await dialog.getByRole('button', { name: 'Copy email' }).click();
      await p.getByRole('status').filter({ hasText: 'Copied!' }).waitFor();
      assert.equal(
        await p.evaluate(() => navigator.clipboard.readText()),
        'vrjkothari22@gmail.com'
      );
    } else {
      await p.evaluate(() =>
        Object.defineProperty(navigator, 'clipboard', {
          configurable: true,
          value: {
            writeText: async (text) => {
              window.__copiedEmail = text;
            },
          },
        })
      );
      await dialog.getByRole('button', { name: 'Copy email' }).click();
      await p.getByRole('status').filter({ hasText: 'Copied!' }).waitFor();
      assert.equal(await p.evaluate(() => window.__copiedEmail), 'vrjkothari22@gmail.com');
    }
    assert.equal(
      (await new AxeBuilder({ page: p }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze())
        .violations.length,
      0
    );
    await p.screenshot({ path: `artifacts/contact-${engine}-${width}.png` });
    await p.keyboard.press('Escape');
    assert(!(await dialog.isVisible()));
    assert(await trigger.evaluate((e) => e === document.activeElement));
    await trigger.click();
    await p.getByRole('button', { name: 'Close contact dialog' }).click();
    assert(!(await dialog.isVisible()));
    await trigger.click();
    await p.mouse.click(2, 2);
    assert(!(await dialog.isVisible()));
    assert(await trigger.evaluate((e) => e === document.activeElement));
    await trigger.click();
    await p.evaluate(() =>
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: {
          writeText: async () => {
            throw Error('Denied');
          },
        },
      })
    );
    await dialog.getByRole('button', { name: 'Copy email' }).click();
    await p.getByRole('status').filter({ hasText: 'Select and copy' }).waitFor();
    assert(await dialog.getByLabel('Email address').evaluate((e) => e === document.activeElement));
    assert((await p.evaluate(() => document.documentElement.scrollWidth)) <= width);
    assert.deepEqual(errors, []);
    await c.close();
    console.log(engine, 'contact modal passed', width);
  }
} finally {
  await browser.close();
}
