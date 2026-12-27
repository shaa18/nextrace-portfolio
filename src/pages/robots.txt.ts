import type { APIRoute } from 'astro';
import { withBase } from '@/utils/withBase';

export const GET: APIRoute = ({ site }) => {
  const origin = site || 'https://shaa18.github.io';
  const sitemapUrl = new URL(withBase('/sitemap-index.xml'), origin).toString();
  const body = `User-agent: *\nAllow: /\n\nSitemap: ${sitemapUrl}\n`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
