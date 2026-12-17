import type { APIRoute } from 'astro';
import { ENTITIES } from '../data/entities';
import { PORTALS, recordPath } from '../data/site';
import { ARTICLES } from '../data/articles';

export const GET: APIRoute = () => {
  const entityPayload = ENTITIES.map((entity) => ({
    id: entity.id,
    name: entity.name,
    collection: entity.collection,
    portal: entity.portal,
    portalLabel: PORTALS[entity.portal].code,
    summary: entity.summary,
    kicker: entity.kicker ?? '',
    verification: entity.verification,
    updated: entity.updated,
    href: recordPath(entity.portal, entity.collection, entity.id),
    identifiers: entity.identifiers,
    fields: entity.fields,
    related: entity.related,
    sources: entity.sources,
  }));
  const articlePayload = ARTICLES.map((article) => ({
    id: article.id,
    name: article.title,
    collection: 'knowledge',
    portal: article.portal,
    portalLabel: PORTALS[article.portal].code,
    summary: article.summary,
    kicker: article.readingTime,
    verification: 'editorial',
    updated: article.date,
    href: `/knowledge/${article.slug}/`,
    identifiers: [],
    fields: [],
    related: article.related.map((id) => ({ id, label: ENTITIES.find((entity) => entity.id === id)?.name ?? id })),
    sources: article.sources,
  }));
  return new Response(JSON.stringify([...entityPayload, ...articlePayload]), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
