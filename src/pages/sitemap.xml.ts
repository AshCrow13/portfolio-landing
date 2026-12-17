import type { APIRoute } from 'astro';
import { PROJECTS } from '../data/projects';
import { withBase } from '../utils/url';

export const GET: APIRoute = ({ site }) => {
  const siteOrigin = (site?.toString() ?? 'https://ashcrow13.github.io').replace(/\/$/, '');
  const lastMod = new Date().toISOString().split('T')[0];

  const staticRoutes = [
    '/',
    '/sobre-mi/',
    '/proyectos/',
    '/en/',
    '/en/about/',
    '/en/projects/'
  ];

  const projectRoutes = PROJECTS.flatMap((project) => [
    `/proyectos/${project.id}/`,
    `/en/projects/${project.id}/`
  ]);

  const allRoutes = [...staticRoutes, ...projectRoutes];
  const urlEntries = allRoutes
    .map(
      (route) => `  <url>
    <loc>${siteOrigin}${withBase(route)}</loc>
    <lastmod>${lastMod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${route === '/' || route === '/en/' ? '1.0' : '0.8'}</priority>
  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8'
    }
  });
};
