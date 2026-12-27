export interface SeoProps {
  title: string;
  description: string;
  canonicalUrl?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  authorName?: string;
}

export interface BreadcrumbItem {
  name: string;
  url: string;
}

/**
 * Normalize canonical URLs so directory-style HTML routes consistently end with
 * a trailing slash — matching internal links and @astrojs/sitemap entries on
 * both root (`/`) and GitHub Pages project subpaths (`/nextrace-portfolio/`).
 */
export function normalizeCanonicalUrl(pathname: string, site: URL | string): string {
  const url = new URL(pathname, site);
  url.search = '';
  url.hash = '';

  const lastSegment = url.pathname.split('/').pop() || '';
  const hasFileExtension = /\.[a-z0-9]+$/i.test(lastSegment);
  if (!hasFileExtension && !url.pathname.endsWith('/')) {
    url.pathname = `${url.pathname}/`;
  }

  return url.toString();
}

export function truncateMetaDescription(text: string, maxLen = 160): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  const safeCut = lastSpace > maxLen * 0.6 ? sliced.slice(0, lastSpace) : sliced;
  return `${safeCut.replace(/[,;:.\s-]+$/, '')}…`;
}

const KNOWN_LANGUAGES: Record<string, string> = {
  python: 'Python',
  java: 'Java',
  'java 17': 'Java',
  typescript: 'TypeScript',
  javascript: 'JavaScript',
  bash: 'Bash',
  sql: 'SQL',
  c: 'C',
  'c++': 'C++',
  go: 'Go',
  rust: 'Rust',
};

export function extractProgrammingLanguages(technologies: string[]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const tech of technologies) {
    const mapped = KNOWN_LANGUAGES[tech.trim().toLowerCase()];
    if (mapped && !seen.has(mapped)) {
      seen.add(mapped);
      out.push(mapped);
    }
  }
  return out;
}

export function buildPersonEntity(params: {
  id: string;
  name: string;
  url: string;
  description: string;
  sameAs: string[];
  jobTitle?: string;
  worksFor?: string;
  alumniOf?: string;
  addressLocality?: string;
  addressCountry?: string;
  knowsAbout?: string[];
}) {
  return {
    '@type': 'Person',
    '@id': params.id,
    name: params.name,
    url: params.url,
    description: params.description,
    ...(params.jobTitle ? { jobTitle: params.jobTitle } : {}),
    ...(params.worksFor
      ? {
          worksFor: {
            '@type': 'Organization',
            name: params.worksFor,
          },
        }
      : {}),
    ...(params.alumniOf
      ? {
          alumniOf: {
            '@type': 'CollegeOrUniversity',
            name: params.alumniOf,
          },
        }
      : {}),
    ...(params.addressLocality || params.addressCountry
      ? {
          address: {
            '@type': 'PostalAddress',
            ...(params.addressLocality ? { addressLocality: params.addressLocality } : {}),
            ...(params.addressCountry ? { addressCountry: params.addressCountry } : {}),
          },
        }
      : {}),
    ...(params.knowsAbout && params.knowsAbout.length > 0
      ? { knowsAbout: params.knowsAbout }
      : {}),
    sameAs: params.sameAs.filter(Boolean),
  };
}

export function buildPersonSchema(params: {
  name: string;
  url: string;
  description: string;
  sameAs: string[];
  jobTitle?: string;
  worksFor?: string;
  alumniOf?: string;
  addressLocality?: string;
  addressCountry?: string;
  knowsAbout?: string[];
}) {
  return {
    '@context': 'https://schema.org',
    ...buildPersonEntity({
      id: `${params.url.replace(/\/?$/, '/')}#person`,
      ...params,
    }),
  };
}

export function buildHomeGraph(params: {
  siteName: string;
  siteUrl: string;
  siteDescription: string;
  person: {
    name: string;
    description: string;
    sameAs: string[];
    jobTitle?: string;
    worksFor?: string;
    alumniOf?: string;
    addressLocality?: string;
    addressCountry?: string;
    knowsAbout?: string[];
  };
}) {
  const normalizedSiteUrl = params.siteUrl.replace(/\/?$/, '/');
  const personId = `${normalizedSiteUrl}#person`;
  const websiteId = `${normalizedSiteUrl}#website`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildPersonEntity({
        id: personId,
        url: normalizedSiteUrl,
        ...params.person,
      }),
      {
        '@type': 'WebSite',
        '@id': websiteId,
        name: params.siteName,
        alternateName: `${params.siteName} — ${params.person.name}`,
        url: normalizedSiteUrl,
        description: params.siteDescription,
        inLanguage: 'en',
        author: { '@id': personId },
        publisher: { '@id': personId },
      },
    ],
  };
}

export function buildBreadcrumbList(items: BreadcrumbItem[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function buildProfilePageGraph(params: {
  url: string;
  name: string;
  description: string;
  homeUrl: string;
  person: {
    name: string;
    description: string;
    sameAs: string[];
    jobTitle?: string;
    worksFor?: string;
    alumniOf?: string;
    addressLocality?: string;
    addressCountry?: string;
    knowsAbout?: string[];
  };
}) {
  const normalizedHomeUrl = params.homeUrl.replace(/\/?$/, '/');
  const personId = `${normalizedHomeUrl}#person`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        name: params.name,
        description: params.description,
        url: params.url,
        inLanguage: 'en',
        mainEntity: buildPersonEntity({
          id: personId,
          url: normalizedHomeUrl,
          ...params.person,
        }),
      },
      buildBreadcrumbList([
        { name: 'Overview', url: normalizedHomeUrl },
        { name: 'About', url: params.url },
      ]),
    ],
  };
}

export function buildCollectionPageGraph(params: {
  name: string;
  description: string;
  url: string;
  homeUrl: string;
  breadcrumbName: string;
  items?: Array<{ name: string; url: string; description?: string }>;
}) {
  const graph: Record<string, unknown>[] = [
    {
      '@type': 'CollectionPage',
      name: params.name,
      description: params.description,
      url: params.url,
      inLanguage: 'en',
      ...(params.items && params.items.length > 0
        ? {
            mainEntity: {
              '@type': 'ItemList',
              numberOfItems: params.items.length,
              itemListElement: params.items.map((item, idx) => ({
                '@type': 'ListItem',
                position: idx + 1,
                name: item.name,
                url: item.url,
                ...(item.description ? { description: item.description } : {}),
              })),
            },
          }
        : {}),
    },
    buildBreadcrumbList([
      { name: 'Overview', url: params.homeUrl.replace(/\/?$/, '/') },
      { name: params.breadcrumbName, url: params.url },
    ]),
  ];

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function buildProjectGraph(params: {
  title: string;
  description: string;
  url: string;
  homeUrl: string;
  systemsUrl: string;
  authorName: string;
  authorUrl: string;
  imageUrl: string;
  datePublished: string;
  dateModified?: string;
  keywords: string[];
  repositoryUrl?: string;
  isPublicSourceRepo?: boolean;
}) {
  const authorRef = {
    '@type': 'Person',
    name: params.authorName,
    url: params.authorUrl,
  };

  const languages = extractProgrammingLanguages(params.keywords);
  const workId = `${params.url}#project`;

  const workEntity: Record<string, unknown> =
    params.repositoryUrl && params.isPublicSourceRepo
      ? {
          '@type': 'SoftwareSourceCode',
          '@id': workId,
          name: params.title,
          description: params.description,
          url: params.url,
          codeRepository: params.repositoryUrl,
          author: authorRef,
          ...(languages.length > 0 ? { programmingLanguage: languages } : {}),
          ...(params.keywords.length > 0 ? { keywords: params.keywords.join(', ') } : {}),
        }
      : {
          '@type': 'CreativeWork',
          '@id': workId,
          name: params.title,
          description: params.description,
          url: params.url,
          author: authorRef,
          ...(params.repositoryUrl ? { sameAs: params.repositoryUrl } : {}),
          ...(params.keywords.length > 0 ? { keywords: params.keywords.join(', ') } : {}),
        };

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        headline: params.title,
        description: params.description,
        url: params.url,
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': params.url,
        },
        image: params.imageUrl,
        inLanguage: 'en',
        author: authorRef,
        publisher: authorRef,
        datePublished: params.datePublished,
        ...(params.dateModified ? { dateModified: params.dateModified } : {}),
        ...(params.keywords.length > 0 ? { keywords: params.keywords.join(', ') } : {}),
        about: { '@id': workId },
      },
      workEntity,
      buildBreadcrumbList([
        { name: 'Overview', url: params.homeUrl.replace(/\/?$/, '/') },
        { name: 'Systems', url: params.systemsUrl },
        { name: params.title, url: params.url },
      ]),
    ],
  };
}

export function buildArticleSchema(params: {
  headline: string;
  description: string;
  url: string;
  authorName: string;
  authorUrl?: string;
  imageUrl?: string;
  datePublished: string;
  dateModified?: string;
  keywords?: string[];
  breadcrumbs?: BreadcrumbItem[];
}) {
  const authorObj = {
    '@type': 'Person',
    name: params.authorName,
    ...(params.authorUrl ? { url: params.authorUrl } : {}),
  };

  const article = {
    '@type': 'TechArticle',
    headline: params.headline,
    description: params.description,
    url: params.url,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': params.url,
    },
    ...(params.imageUrl ? { image: params.imageUrl } : {}),
    inLanguage: 'en',
    author: authorObj,
    publisher: authorObj,
    datePublished: params.datePublished,
    ...(params.dateModified ? { dateModified: params.dateModified } : {}),
    ...(params.keywords && params.keywords.length > 0
      ? { keywords: params.keywords.join(', ') }
      : {}),
  };

  if (params.breadcrumbs && params.breadcrumbs.length > 0) {
    return {
      '@context': 'https://schema.org',
      '@graph': [article, buildBreadcrumbList(params.breadcrumbs)],
    };
  }

  return {
    '@context': 'https://schema.org',
    ...article,
  };
}
