import type { APIRoute } from 'astro';
import { withBase } from '../utils/url';

export const GET: APIRoute = ({ site }) => {
  const siteOrigin = (site?.toString() ?? 'https://ashcrow13.github.io').replace(/\/$/, '');
  const sitemapUrl = `${siteOrigin}${withBase('/sitemap.xml')}`;
  const body = `User-agent: *\nAllow: /\n\nSitemap: ${sitemapUrl}\n`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8'
    }
  });
};
