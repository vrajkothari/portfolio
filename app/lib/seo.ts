import type { MetaDescriptor } from '@remix-run/node';

import { pages, siteConfig } from '../../config/site.mjs';
export const site = siteConfig(import.meta.env.VITE_SITE_URL, import.meta.env.VITE_INDEXABLE);
export function metadata(route: keyof typeof pages): MetaDescriptor[] {
  const page = pages[route];
  const tags: MetaDescriptor[] = [
    { title: page.title },
    { name: 'description', content: page.description },
    { name: 'robots', content: site.indexable ? 'index, follow' : 'noindex, nofollow' },
    { property: 'og:title', content: page.title },
    { property: 'og:description', content: page.description },
    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: 'Vraj Kothari' },
    { property: 'og:locale', content: 'en_US' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: page.title },
    { name: 'twitter:description', content: page.description },
    {
      'script:ld+json': {
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: 'Vraj Kothari',
        ...(site.origin ? { url: site.origin + '/', '@id': site.origin + '/#person' } : {}),
        sameAs: ['https://github.com/vrajkothari', 'https://linkedin.com/in/vraj-kothari'],
        affiliation: { '@type': 'CollegeOrUniversity', name: 'Georgia Institute of Technology' },
        knowsAbout: ['Software engineering', 'Applied AI', 'Full-stack development'],
      },
    },
  ];
  if (site.origin)
    tags.push(
      { tagName: 'link', rel: 'canonical', href: site.origin + route },
      { property: 'og:url', content: site.origin + route },
      { property: 'og:image', content: site.origin + '/social-preview.png' },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      {
        property: 'og:image:alt',
        content: 'Vraj Kothari — Software engineering, applied AI, full stack',
      },
      { name: 'twitter:image', content: site.origin + '/social-preview.png' },
      {
        name: 'twitter:image:alt',
        content: 'Vraj Kothari — Software engineering, applied AI, full stack',
      }
    );
  return tags;
}
