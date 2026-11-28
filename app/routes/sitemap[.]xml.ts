import { site } from '~/lib/seo';

import { pages } from '../../config/site.mjs';
export function loader() {
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${
      site.origin && site.indexable
        ? Object.keys(pages)
            .map((path) => `<url><loc>${(site.origin + path).replaceAll('&', '&amp;')}</loc></url>`)
            .join('')
        : ''
    }</urlset>`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } }
  );
}
