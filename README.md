# Vraj Kothari portfolio

Remix 2, React 18, TypeScript, Tailwind 3, Vite 6, and Express. Seven routes: Home, About, Education, Experience, Projects, Personal, Resume.

## Local development

Use Node 22 and npm. Run `npm ci`, then `npm run dev` (port 3000). Run `npm run typecheck` and `npm run lint` before `npm run build`. Preview the completed production build with `npm run start`; use `PORT=3001 npm run start` for a separate port. Restart production after rebuilding.

Development uses Remix SSR. Production uses the prerendered static Vercel artifact described below; no deployment has been performed.

## Content and publication

Experience and skills live in `app/data/portfolio.ts`; projects in `app/data/projects.ts`; optional personal images in `app/data/personal.ts`. Add only approved assets and verified links.

`app/data/resumes.ts` gates PDF links using explicit approval and a public URL. Private source/review files stay ignored. The owner approved the unchanged BS/MS original as the single public resume. The new-grad PDF has been removed from public assets. Only the named public resume copy is allowed by SHA-256 in `config/approved-resumes.json`; other private files must never enter public assets. Removing a file from the working tree does not remove Git history.


## Production build and deployment

Recommended: prerender all seven routes and deploy static files to Vercel Hobby. SSR remains available for development/reference; no server function is needed for this informational site.

```sh
npm ci
npm run typecheck
npm run lint
npm run build:static
npm test
npm run preview:static
```

Preview serves `dist` on port 3002. The build also prepares `.vercel/output/static` and `.vercel/output/config.json` with explicit routes, a real 404, hashed CSP, and security headers. `vercel.json` selects `npm ci` and `npm run build:static`. Do not configure this as the Vite SPA preset or add a catch-all redirect to the homepage.

Set build-time `VITE_SITE_URL` to the approved HTTPS origin once the hosting URL is known. Set `VITE_INDEXABLE=true` only for approved production builds; leave it unset/false for previews. Without an origin, canonical/social URL fields are omitted, the sitemap is empty, and robots/meta/HTTP headers block indexing. These variables are public configuration, never secrets. Rebuild when changing them. No runtime environment variables are needed for static hosting.

`npm run build` / `npm run start` retain the existing SSR workflow. New page loaders, mutations, Single Fetch or lazy server route discovery require a fresh architecture review; the static builder rejects them. Static content, including the footer year, refreshes on rebuild.

## Reproducible browser and performance checks

Audit tools are development-only and are not application dependencies. Example temporary installation:

```sh
npm install --prefix /tmp/portfolio-audit --no-audit --no-fund playwright-core@1.56.1 @axe-core/playwright@4.10.2 lighthouse@12.8.2
AUDIT_TOOLS_PATH=/tmp/portfolio-audit node scripts/regression.mjs http://localhost:3002
AUDIT_TOOLS_PATH=/tmp/portfolio-audit node scripts/contact-regression.mjs http://localhost:3002
AUDIT_TOOLS_PATH=/tmp/portfolio-audit node scripts/performance.mjs http://localhost:3002
```

The default Chrome executable is the installed macOS Google Chrome; set `CHROME_PATH` on other platforms. For genuine Firefox/WebKit engine tests, install those engines using the temporary playwright-core CLI, then set `TEST_BROWSER=firefox` or `TEST_BROWSER=webkit` and the corresponding `PLAYWRIGHT_BROWSERS_PATH`. WebKit link-tab testing uses Option-Tab to match macOS link focus policy. Results and screenshots go to ignored `artifacts/`. Run performance checks without other browser workloads.
