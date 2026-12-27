export interface SeoProps {
  title: string;
  description: string;
  canonicalUrl?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  authorName?: string;
}

export function buildPersonSchema(params: {
  name: string;
  url: string;
  description: string;
  sameAs: string[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: params.name,
    url: params.url,
    description: params.description,
    sameAs: params.sameAs.filter(Boolean),
  };
}

export function buildArticleSchema(params: {
  headline: string;
  description: string;
  url: string;
  authorName: string;
  datePublished: string;
  dateModified?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: params.headline,
    description: params.description,
    url: params.url,
    author: {
      '@type': 'Person',
      name: params.authorName,
    },
    datePublished: params.datePublished,
    ...(params.dateModified ? { dateModified: params.dateModified } : {}),
  };
}
