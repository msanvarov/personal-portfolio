import { STUDIO } from './studio';

/**
 * The one schema.org Person entry for Sal, shared by the prerendered HTML
 * (scripts/prerender.ts) and the client-side <Seo> tags. Every copy on a page
 * carries the same @id, so crawlers read them as one entity.
 *
 * `sameAs` is for profiles of Sal himself. Companies go in `worksFor`; the
 * DBS Labs @id matches the Organization entry published on dbs-labs.ai.
 */
export const personRef = (site: string) => ({
  '@type': 'Person',
  '@id': `${site}/#sal`,
  name: 'Sal Anvarov',
  url: `${site}/`,
});

export const personSchema = (site: string) => ({
  '@context': 'https://schema.org',
  ...personRef(site),
  alternateName: 'Salimjon Anvarov',
  image: `${site}/assets/3d-headshot.png`,
  jobTitle:
    'Full Stack Developer, Founder of DBS Labs & Co-founder of Cleanlist.ai',
  description:
    'Full stack developer in Toronto, founder of DBS Labs and co-founder of Cleanlist.ai. Presents at a Toronto Meetup on AI topics — using different AI techniques to build AI-native software.',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Toronto',
    addressCountry: 'CA',
  },
  worksFor: [
    {
      '@type': 'Organization',
      '@id': `${STUDIO.url}/#organization`,
      name: STUDIO.name,
      url: STUDIO.url,
    },
    {
      '@type': 'Organization',
      name: 'Cleanlist.ai',
      url: 'https://cleanlist.ai',
    },
  ],
  sameAs: [
    'https://github.com/msanvarov',
    'https://linkedin.com/in/sal-anvarov',
  ],
  knowsAbout: [
    'TypeScript',
    'React',
    'Next.js',
    'Node.js',
    'NestJS',
    'AWS',
    'GCP',
    'AI engineering',
    'Full stack web development',
  ],
});
