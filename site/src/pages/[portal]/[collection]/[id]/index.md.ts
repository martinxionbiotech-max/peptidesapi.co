import type { APIRoute } from 'astro';
import { ENTITIES, relatedEntities, type Entity } from '../../../../data/entities';
import { COLLECTIONS, PORTALS, SITE, recordPath, type CollectionKey, type PortalKey } from '../../../../data/site';
import { recordBoundary, verificationLabel } from '../../../../lib/verification';

export function getStaticPaths() {
  return ENTITIES.map((entity) => ({
    params: { portal: entity.portal, collection: entity.collection, id: entity.id },
    props: { entity },
  }));
}

export const GET: APIRoute = ({ props }) => {
  const entity = (props as { entity: Entity }).entity;
  const portal = PORTALS[entity.portal as PortalKey];
  const collection = COLLECTIONS[entity.collection as CollectionKey];
  const related = relatedEntities(entity);
  const url = `${SITE.url}${recordPath(entity.portal, entity.collection, entity.id)}`;
  const lines: string[] = [
    `# ${entity.name} (${entity.id})`,
    '',
    `> ${entity.summary}`,
    '',
    `- Collection: ${portal.code} / ${collection.label}`,
    `- Verification: ${verificationLabel(entity.verification)}`,
    `- Updated: ${entity.updated}`,
    `- Canonical: ${url}`,
    '',
  ];
  if (entity.identifiers.length) {
    lines.push('## Key identifiers', '');
    for (const item of entity.identifiers) lines.push(`- ${item.label}: ${item.value}`);
    lines.push('');
  }
  if (entity.fields.length) {
    lines.push('## Record fields', '');
    for (const item of entity.fields) lines.push(`- ${item.label}: ${item.value}`);
    lines.push('');
  }
  if (entity.sources.length) {
    lines.push('## Sources', '');
    for (const source of entity.sources) {
      lines.push(`- ${source.label}${source.url ? `: ${source.url}` : ''} — ${source.type} · accessed ${source.accessed}${source.note ? ` — ${source.note}` : ''}`);
    }
    lines.push('');
  }
  if (related.length) {
    lines.push('## Related records', '');
    for (const item of related) lines.push(`- ${item.label} (${item.id})${item.href ? `: ${SITE.url}${item.href}` : ''}`);
    lines.push('');
  }
  lines.push('## Record boundary', '', recordBoundary(entity.verification), '', `Source policy: ${SITE.url}/sources/`);
  return new Response(lines.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
