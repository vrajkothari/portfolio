import { createHash } from 'node:crypto';
import { cp, mkdir, readFile, writeFile, rm, readdir } from 'node:fs/promises';
import path from 'node:path';

import { createRequestHandler } from '@remix-run/node';

import { pages, siteConfig } from '../config/site.mjs';
const site = siteConfig(process.env.VITE_SITE_URL, process.env.VITE_INDEXABLE);
const out = path.resolve('dist');
await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
await cp('build/client', out, {
  recursive: true,
  filter: (src) => !path.basename(src).startsWith('.'),
});
const build = await import('../build/server/index.js');
if (build.future?.v3_singleFetch || build.future?.v3_lazyRouteDiscovery)
  throw new Error('Static build requires complete eager route discovery and no Single Fetch');
for (const route of Object.values(build.routes)) {
  if (
    route.module.default &&
    ['loader', 'action', 'clientLoader', 'clientAction'].some((key) => key in route.module)
  )
    throw new Error(
      'Interactive data routes require an explicit static architecture review: ' + route.id
    );
}
const handle = createRequestHandler(build, 'production');
const hashes = new Set();
for (const route of Object.keys(pages)) {
  const response = await handle(new Request((site.origin || 'http://localhost') + route));
  if (response.status !== 200) throw Error(`Prerender failed: ${route}`);
  const html = await response.text();
  if (!html.includes('<h1')) throw Error(`Missing route HTML: ${route}`);
  for (const match of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (!/\bsrc=/.test(match[1]))
      hashes.add("'sha256-" + createHash('sha256').update(match[2]).digest('base64') + "'");
  }
  await writeFile(path.join(out, route === '/' ? 'index.html' : route.slice(1) + '.html'), html);
}
for (const route of ['/robots.txt', '/sitemap.xml']) {
  const response = await handle(new Request((site.origin || 'http://localhost') + route));
  if (response.status !== 200) throw Error(route);
  await writeFile(path.join(out, route.slice(1)), await response.text());
}
await writeFile(
  path.join(out, '404.html'),
  '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex, nofollow"><title>Page not found | Vraj Kothari</title><style>body{background:#0b1220;color:#edf4fc;font:1.2rem/1.6 system-ui;margin:10vh auto;padding:2rem;max-width:45rem}a{color:#67e8f9}a:focus-visible{outline:3px solid #67e8f9;outline-offset:5px}</style></head><body><main><h1>Page not found</h1><p>This address does not match a page on my portfolio.</p><a href="/">Return to Home</a></main></body></html>'
);
const csp =
  "default-src 'self'; script-src 'self' " +
  [...hashes].join(' ') +
  "; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'; frame-ancestors 'none'";
const headers = {
  'Content-Security-Policy': csp,
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'DENY',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
};
if (!site.indexable) headers['X-Robots-Tag'] = 'noindex, nofollow';
await writeFile(
  path.join(out, '_headers'),
  '/*\n' +
    Object.entries(headers)
      .map(([k, v]) => '  ' + k + ': ' + v)
      .join('\n') +
    '\n/assets/*\n  Cache-Control: public, max-age=31536000, immutable\n'
);
// Build Output API: static files only, explicit clean routes, real 404s, no server functions.
await rm('.vercel/output', { recursive: true, force: true });
await mkdir('.vercel/output', { recursive: true });
await cp(out, '.vercel/output/static', {
  recursive: true,
  filter: (src) => path.basename(src) !== '_headers',
});
const routes = [
  { src: '/.*', headers, continue: true },
  {
    src: '^/assets/.*$',
    headers: { 'Cache-Control': 'public, max-age=31536000, immutable' },
    continue: true,
  },
  ...Object.keys(pages).map((route) => ({
    src: route === '/' ? '^/$' : '^' + route + '/?$',
    dest: route === '/' ? '/index.html' : route + '.html',
  })),
  {
    src: '^/(about|education|experience|projects|personal|resume)\\.html$',
    status: 308,
    headers: { Location: '/$1' },
  },
  { handle: 'filesystem' },
  { src: '/.*', dest: '/404.html', status: 404 },
];
await writeFile('.vercel/output/config.json', JSON.stringify({ version: 3, routes }, null, 2));
const approvedResumes = JSON.parse(await readFile('config/approved-resumes.json', 'utf8'));
async function audit(dir, base = dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (['private', 'build', 'node_modules', '.git', '.vite'].includes(entry.name))
        throw Error('Forbidden artifact directory ' + p);
      await audit(p, base);
    } else {
      if (
        entry.name.startsWith('.') ||
        /PHASE_\d|\.map$|\.env|legacy|resume-legacy/i.test(entry.name)
      )
        throw Error('Forbidden artifact ' + p);
      if (entry.name.endsWith('.pdf')) {
        const relative = path.relative(base, p).split(path.sep).join('/');
        const expected = approvedResumes[relative];
        if (
          !expected ||
          createHash('sha256')
            .update(await readFile(p))
            .digest('hex') !== expected
        )
          throw Error('Unapproved or changed PDF ' + p);
      }
      if (/\.(?:html|js|json|txt|xml|svg)$/.test(entry.name)) {
        const text = await readFile(p, 'utf8');
        if (/267\D*707\D*8448|US Citizen|Vraj_Kothari_Resume_(BSMS|NG)/i.test(text))
          throw Error('Private information ' + p);
      }
    }
  }
}
for (const relative of Object.keys(approvedResumes)) {
  if (
    createHash('sha256')
      .update(await readFile(path.join(out, relative)))
      .digest('hex') !== approvedResumes[relative]
  )
    throw Error('Missing/changed approved resume ' + relative);
}
await audit(out);
await audit('.vercel/output/static');
console.log(
  `Prerendered ${Object.keys(pages).length} complete pages; artifact privacy checks passed; indexing=${site.indexable}`
);
