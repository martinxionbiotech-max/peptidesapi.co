import type { APIRoute } from 'astro';
import { ENTITIES } from '../data/entities';
import { PORTALS, PORTAL_ORDER, SITE } from '../data/site';
import { verificationCounts } from '../lib/verification';

export const GET: APIRoute = () => {
  const counts = verificationCounts(ENTITIES);
  const payload = {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    name: 'Peptides API Intelligence — four connected peptide databases',
    description: `Public index of ${counts.total} peptide records across four connected portals (DATA, RESEARCH, TECH, MARKET): ${counts.partially_verified} partially verified, ${counts.sample} sample. Records carry verification states, source references and related-record links.`,
    url: `${SITE.url}/dataset.json`,
    sameAs: [`${SITE.url}/`],
    creator: { '@id': `${SITE.url}/#organization` },
    publisher: { '@id': `${SITE.url}/#organization` },
    dateModified: '2026-12-18',
    isAccessibleForFree: true,
    license: `${SITE.url}/terms/`,
    keywords: [
      'peptide API database',
      'peptide molecule database',
      'peptide manufacturing technology',
      'peptide manufacturers',
      'peptide research records',
    ],
    variableMeasured: [
      'molecule identity identifier',
      'verification state',
      'source reference',
      'related record',
    ],
    distribution: [
      {
        '@type': 'DataDownload',
        encodingFormat: 'application/json',
        contentUrl: `${SITE.url}/search-index.json`,
        name: 'Search index — all entities and knowledge notes',
      },
      ...PORTAL_ORDER.map((key) => ({
        '@type': 'DataDownload',
        encodingFormat: 'application/json',
        contentUrl: `${SITE.url}/${key}/export.json`,
        name: `${PORTALS[key].code} portal export — ${PORTALS[key].name}`,
      })),
    ],
  };
  return new Response(JSON.stringify(payload, null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
