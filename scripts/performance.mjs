import { execFile } from 'node:child_process';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { promisify } from 'node:util';
const exec = promisify(execFile);
const tools = process.env.AUDIT_TOOLS_PATH || '/tmp/portfolio-audit';
const cli = path.join(tools, 'node_modules/lighthouse/cli/index.js');
const base = process.argv[2] || 'http://localhost:3002';
const summary = [];
await mkdir('artifacts', { recursive: true });
for (const route of [
  '/',
  '/about',
  '/education',
  '/experience',
  '/projects',
  '/personal',
  '/resume',
]) {
  const file = path.resolve(`artifacts/lighthouse-${route === '/' ? 'home' : route.slice(1)}.json`);
  await exec(
    process.execPath,
    [
      cli,
      base + route,
      '--chrome-flags=--headless --disable-gpu',
      '--quiet',
      '--output=json',
      '--output-path=' + file,
    ],
    {
      env: {
        ...process.env,
        CHROME_PATH:
          process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
      },
      maxBuffer: 1024 * 1024,
    }
  );
  const report = JSON.parse(await readFile(file, 'utf8'));
  const item = {
    route,
    mode: 'Lighthouse default simulated mobile',
    scores: Object.fromEntries(
      Object.entries(report.categories).map(([name, v]) => [name, Math.round(v.score * 100)])
    ),
    metrics: Object.fromEntries(
      [
        'first-contentful-paint',
        'largest-contentful-paint',
        'total-blocking-time',
        'cumulative-layout-shift',
        'speed-index',
      ].map((id) => [id, report.audits[id].numericValue])
    ),
  };
  summary.push(item);
  console.log(JSON.stringify(item));
  await writeFile('artifacts/performance-summary.json', JSON.stringify(summary, null, 2));
}
