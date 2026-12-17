import type { APIRoute } from 'astro';
import { COLLECTIONS_BY_PORTAL, PORTALS, PORTAL_ORDER, recordPath, SITE } from '../data/site';
import { ENTITIES } from '../data/entities';
import { ARTICLES } from '../data/articles';

export const GET: APIRoute = () => {
  const paths = [
    '/',
    '/about/',
    '/sources/',
    '/contact/',
    '/search/',
    '/knowledge/',
    '/rfq/',
    '/methodology/',
    '/company-verification/',
    '/corrections/',
    '/privacy/',
    '/terms/',
    '/cookies/',
    '/accessibility/',
    '/disclaimer/',
    '/compliance/',
    '/declarations/',
    '/editorial-policy/',
    '/conflict-of-interest/',
    ...PORTAL_ORDER.map((portal) => `/${portal}/`),
    ...PORTAL_ORDER.flatMap((portal) => COLLECTIONS_BY_PORTAL[portal].map((collection) => `/${portal}/${collection}/`)),
    ...ENTITIES.map((entity) => recordPath(entity.portal, entity.collection, entity.id)),
    ...ARTICLES.map((article) => `/knowledge/${article.slug}/`),
  ];
  const unique = [...new Set(paths)];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${unique.map((path) => `  <url><loc>${new URL(path, SITE.url).toString()}</loc><lastmod>${SITE.updated}</lastmod></url>`).join('\n')}
</urlset>`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
