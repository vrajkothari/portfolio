import { site } from '~/lib/seo';
export function loader() {
  return new Response(
    `User-agent: *\n${site.indexable ? 'Allow: /' : 'Disallow: /'}\n${site.origin && site.indexable ? `Sitemap: ${site.origin}/sitemap.xml\n` : ''}`,
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } }
  );
}
