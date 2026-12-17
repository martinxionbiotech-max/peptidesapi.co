import type { APIRoute } from 'astro';
import { ENTITIES } from '../data/entities';
import { PORTALS, recordPath } from '../data/site';

export const GET: APIRoute = () => {
  const payload = ENTITIES.map((entity) => ({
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
  return new Response(JSON.stringify(payload), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
