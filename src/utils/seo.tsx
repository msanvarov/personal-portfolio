import { Helmet } from 'react-helmet-async';
import { useLocation } from '@tanstack/react-router';
import { personRef, personSchema } from './person';

export const SITE_URL = (
  import.meta.env.VITE_SITE_URL ?? 'https://www.sal-anvarov.com'
).replace(/\/+$/, '');

export const SITE_NAME = 'Sal Anvarov';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/assets/3d-headshot.png`;

const stripSlash = (path: string) => path.replace(/\/$/, '') || '/';

export const canonicalFor = (path: string) =>
  `${SITE_URL}${stripSlash(path)}`;

type SeoProps = {
  title: string;
  description: string;
  path?: string;
  image?: string;
  type?: 'website' | 'article' | 'profile';
  keywords?: string;
  noindex?: boolean;
  jsonLd?: Record<string, unknown> | Array<Record<string, unknown>>;
};

export const Seo = ({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  type = 'website',
  keywords,
  noindex,
  jsonLd,
}: SeoProps) => {
  const location = useLocation();
  const resolvedPath = path ?? location.pathname;
  const url = canonicalFor(resolvedPath);
  const fullTitle = `${title} | ${SITE_NAME}`;
  const ldEntries = jsonLd
    ? Array.isArray(jsonLd)
      ? jsonLd
      : [jsonLd]
    : [];

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {keywords ? <meta name="keywords" content={keywords} /> : null}
      <link rel="canonical" href={url} />
      {noindex ? <meta name="robots" content="noindex,nofollow" /> : null}

      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {ldEntries.map((entry, i) => (
        <script
          key={i}
          type="application/ld+json"
          // helmet preserves the inner JSON string literally
        >
          {JSON.stringify(entry)}
        </script>
      ))}
    </Helmet>
  );
};

// ---- JSON-LD builders ----------------------------------------------------

export const personLd = () => personSchema(SITE_URL);

export const websiteLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#site`,
  name: SITE_NAME,
  url: SITE_URL,
  inLanguage: 'en',
  author: personRef(SITE_URL),
  publisher: personRef(SITE_URL),
});

export const breadcrumbLd = (
  trail: Array<{ name: string; path: string }>
) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: trail.map((step, idx) => ({
    '@type': 'ListItem',
    position: idx + 1,
    name: step.name,
    item: canonicalFor(step.path),
  })),
});

type ArticleLdInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  created?: string;
  modified?: string;
  category?: string;
  tag?: string;
};

export const articleLd = ({
  title,
  description,
  path,
  image,
  created,
  modified,
  category,
  tag,
}: ArticleLdInput) => ({
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: title,
  description,
  mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalFor(path) },
  url: canonicalFor(path),
  image: image ? [image] : [DEFAULT_OG_IMAGE],
  datePublished: created,
  dateModified: modified ?? created,
  author: personRef(SITE_URL),
  publisher: personRef(SITE_URL),
  articleSection: category,
  keywords: tag,
  inLanguage: 'en',
});

type CaseStudyLdInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  client?: string;
  category?: string;
  created?: string;
  modified?: string;
};

export const caseStudyLd = ({
  title,
  description,
  path,
  image,
  client,
  category,
  created,
  modified,
}: CaseStudyLdInput) => ({
  '@context': 'https://schema.org',
  '@type': 'CreativeWork',
  name: title,
  description,
  url: canonicalFor(path),
  image: image ? [image] : [DEFAULT_OG_IMAGE],
  author: personRef(SITE_URL),
  creator: personRef(SITE_URL),
  about: client,
  genre: category,
  dateCreated: created,
  dateModified: modified ?? created,
});
