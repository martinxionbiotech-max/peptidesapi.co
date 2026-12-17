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
    ...ENTITIES.filter((entity) => entity.verification !== 'sample').map((entity) => recordPath(entity.portal, entity.collection, entity.id)),
    ...ARTICLES.map((article) => `/knowledge/${article.slug}/`),
  ];
  const unique = [...new Set(paths)];
  const entityDates = new Map(ENTITIES.map((entity) => [recordPath(entity.portal, entity.collection, entity.id), entity.updated]));
  const articleDates = new Map(ARTICLES.map((article) => [`/knowledge/${article.slug}/`, article.date]));
  const staticDates: Record<string, string> = {
    '/company-verification/': '2026-12-17',
    '/compliance/': '2026-12-17',
    '/declarations/': '2026-12-17',
    '/editorial-policy/': '2026-12-17',
    '/conflict-of-interest/': '2026-12-17',
  };
  const lastmodFor = (path: string) => entityDates.get(path) ?? articleDates.get(path) ?? staticDates[path] ?? SITE.updated;
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${unique.map((path) => `  <url><loc>${new URL(path, SITE.url).toString()}</loc><lastmod>${lastmodFor(path)}</lastmod></url>`).join('\n')}
</urlset>`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
