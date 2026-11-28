import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile, readdir } from 'node:fs/promises';

import { pages, siteConfig } from '../config/site.mjs';
assert.deepEqual(siteConfig(), { origin: null, indexable: false });
assert.throws(() => siteConfig(undefined, 'true'));
for (const url of [
  'http://example.invalid',
  'https://user:password@example.invalid',
  'https://example.invalid/path',
])
  assert.throws(() => siteConfig(url, 'false'));
const fixture = process.argv[2];
if (fixture) {
  const sitemap = await readFile(fixture + '/sitemap.xml', 'utf8');
  assert.equal((sitemap.match(/<loc>/g) || []).length, 7);
  for (const route of Object.keys(pages)) {
    const text = await readFile(
      fixture + '/' + (route === '/' ? 'index' : route.slice(1)) + '.html',
      'utf8'
    );
    assert(text.includes('https://example.invalid' + route));
    assert(text.includes('index, follow'));
    assert(text.includes('https://example.invalid/social-preview.png'));
  }
  console.log(
    'Reserved-origin indexing fixture: canonicals, social URLs, sitemap and indexing passed'
  );
}
const files = await readdir('dist');
assert(!files.includes('private'));
assert(!files.includes('build'));
assert(files.includes('404.html'));
assert(!(await readFile('dist/index.html', 'utf8')).includes('https://example.invalid'));
const config = JSON.parse(await readFile('.vercel/output/config.json', 'utf8'));
assert.equal(config.version, 3);
assert.equal(config.routes.at(-1).status, 404);
assert(config.routes[0].headers['Content-Security-Policy'].includes('sha256-'));
console.log('Site configuration, default noindex artifact and Vercel static/404 headers passed');

const approved = JSON.parse(await readFile('config/approved-resumes.json', 'utf8'));
assert.equal(Object.keys(approved).length, 2);
for (const root of ['public', 'dist', '.vercel/output/static']) {
  assert.deepEqual(
    (await readdir(root + '/resumes')).sort(),
    Object.keys(approved)
      .map((p) => p.split('/').at(-1))
      .sort()
  );
  for (const [file, hash] of Object.entries(approved)) {
    assert.equal(
      createHash('sha256')
        .update(await readFile(root + '/' + file))
        .digest('hex'),
      hash
    );
  }
}
console.log('Both approved PDF checksums match public and deployment artifacts');
