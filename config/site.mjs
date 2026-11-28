export const pages = {
  '/': {
    title: 'Vraj Kothari | Software Engineering & Applied AI',
    description:
      'Georgia Tech BS/MS Computer Science student building full-stack software and applied AI systems. Explore Shopify experience and independent engineering projects.',
  },
  '/about': {
    title: 'About Vraj Kothari | Georgia Tech & Engineering',
    description:
      'Meet Vraj Kothari: Georgia Tech Computer Science BS/MS student focused on applied AI, full-stack engineering, and scalable systems.',
  },
  '/education': {
    title: 'Education | Vraj Kothari',
    description:
      'Georgia Tech Computer Science BS/MS education, Intelligence and AI concentrations, relevant coursework, and academic involvement.',
  },
  '/experience': {
    title: 'Engineering Experience | Vraj Kothari',
    description:
      'Software engineering work across three Shopify teams, URBN, and CBORD, plus a Snap externship: full-stack products, applied AI, and ML infrastructure.',
  },
  '/projects': {
    title: 'AI & Software Projects | Vraj Kothari',
    description:
      'Explore AI Agent Arena, MRI classifier comparisons, automotive LiDAR, and selected full-stack, cloud, and Android engineering projects.',
  },
  '/personal': {
    title: 'Beyond Engineering | Vraj Kothari',
    description:
      'Life outside software: rock climbing, weightlifting, drones, and technical theater. Personal interests and activities of Vraj Kothari.',
  },
  '/resume': {
    title: 'Resume | Vraj Kothari',
    description:
      'Review Vraj Kothari’s education, software engineering experience, and technical skills. View or download the BS/MS and new-grad resumes.',
  },
};
export function siteConfig(url, indexing) {
  let origin = null;
  if (url) {
    const parsed = new URL(url);
    if (
      parsed.protocol !== 'https:' ||
      parsed.username ||
      parsed.password ||
      parsed.pathname !== '/' ||
      parsed.search ||
      parsed.hash
    )
      throw new Error(
        'VITE_SITE_URL must be an HTTPS origin without credentials, path, query or fragment'
      );
    origin = parsed.origin;
  }
  const indexable = indexing === 'true';
  if (indexable && !origin) throw new Error('Indexing requires VITE_SITE_URL');
  return { origin, indexable };
}
