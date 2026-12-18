import type { APIRoute } from 'astro';
import { COLLECTIONS_BY_PORTAL, PORTALS, PORTAL_ORDER, SITE } from '../data/site';
import { ENTITIES } from '../data/entities';
import { ARTICLES } from '../data/articles';

export const GET: APIRoute = () => {
  const lines: string[] = [
    '# peptidesapi.co',
    '',
    '> B2B peptide intelligence platform operated by Sichuan Jisheng Biopharmaceutical Co., Ltd., with four connected databases: DATA, RESEARCH, TECH and MARKET.',
    '',
    '## Operator',
    `- ${SITE.legalName} (USCC ${SITE.uscc}), ${SITE.address}`,
    `- Company verification: ${SITE.url}/company-verification/`,
    '',
    '## Databases',
    ...PORTAL_ORDER.map((key) => `- ${PORTALS[key].name}: ${SITE.url}/${key}/`),
    '',
    '## Collections',
    ...PORTAL_ORDER.flatMap((key) => COLLECTIONS_BY_PORTAL[key].map((collection) => `- ${PORTALS[key].code} / ${collection}: ${SITE.url}/${key}/${collection}/`)),
    '',
    '## Site pages',
    ...['/', '/about/', '/sources/', '/contact/', '/search/', '/rfq/', '/knowledge/', '/methodology/', '/company-verification/', '/corrections/', '/privacy/', '/terms/', '/cookies/', '/accessibility/', '/disclaimer/', '/compliance/', '/declarations/', '/editorial-policy/', '/conflict-of-interest/'].map((path) => `- ${SITE.url}${path}`),
    '',
    '## Knowledge notes',
    ...ARTICLES.map((article) => `- ${article.title}: ${SITE.url}/knowledge/${article.slug}/`),
    '',
    '## Machine-readable notes',
    ...ARTICLES.map((article) => `- ${article.title} (markdown): ${SITE.url}/knowledge/${article.slug}/index.md`),
    '',
    '## Machine-readable data',
    `- Dataset manifest (JSON-LD): ${SITE.url}/dataset.json`,
    `- Search index (JSON): ${SITE.url}/search-index.json`,
    ...PORTAL_ORDER.map((key) => `- ${PORTALS[key].code} portal export (JSON): ${SITE.url}/${key}/export.json`),
    `- Record pages also publish a markdown alternate: ${SITE.url}/<portal>/<collection>/<ID>/index.md`,
    '',
    '## Record index',
    ...ENTITIES.filter((entity) => entity.verification !== 'sample').map((entity) => `- ${entity.id} — ${entity.name}: ${SITE.url}/${entity.portal}/${entity.collection}/${entity.id}/`),
    '',
    '## Editorial policy',
    '- Every record carries a verification label; `sample` records are demonstration records and must not be treated as verified commercial or regulatory facts.',
    `- Source policy: ${SITE.url}/sources/`,
    `- Editorial policy: ${SITE.url}/editorial-policy/`,
    `- Conflict of interest: ${SITE.url}/conflict-of-interest/`,
  ];
  return new Response(lines.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
