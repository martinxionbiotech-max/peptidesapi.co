import type { APIRoute } from 'astro';
import { ARTICLES } from '../../../data/articles';

export function getStaticPaths() {
  return ARTICLES.map((article) => ({ params: { slug: article.slug }, props: { article } }));
}

export const GET: APIRoute = ({ props }) => {
  const article = (props as { article: typeof ARTICLES[number] }).article;
  const lines: string[] = [
    `# ${article.title}`,
    '',
    `> ${article.summary}`,
    '',
    `ID: ${article.id} · Published: ${article.date} · Reading time: ${article.readingTime}`,
    '',
  ];
  for (const section of article.sections) {
    lines.push(`## ${section.heading}`, '');
    for (const paragraph of section.paragraphs) lines.push(paragraph, '');
    if (section.bullets) {
      for (const bullet of section.bullets) lines.push(`- ${bullet}`);
      lines.push('');
    }
  }
  if (article.faq?.length) {
    lines.push('## Questions buyers ask', '');
    for (const item of article.faq) lines.push(`### ${item.question}`, '', item.answer, '');
  }
  if (article.sources.length) {
    lines.push('## Sources', '');
    for (const source of article.sources) lines.push(`- ${source.label}: ${source.url}${source.note ? ` — ${source.note}` : ''}`);
    lines.push('');
  }
  lines.push('---', '', 'Editorial analysis, not legal, regulatory or medical advice. Verify the current official source before relying on a status or requirement.');
  return new Response(lines.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
