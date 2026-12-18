import type { APIRoute } from 'astro';
import { SITE } from '../data/site';

const aiCrawlers = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'PerplexityBot', 'Google-Extended'];

export const GET: APIRoute = () => {
  const lines = [
    'User-agent: *',
    'Allow: /',
    'Disallow: /admin/',
    '',
    '# Explicit allowance for AI search and answer-engine crawlers. Public pages are open; only /admin/ is excluded.',
    ...aiCrawlers.flatMap((bot) => [`User-agent: ${bot}`, 'Allow: /', 'Disallow: /admin/', '']),
    `Sitemap: ${SITE.url}/sitemap.xml`,
    `# LLM-readable summary: ${SITE.url}/llms.txt`,
    '',
  ];
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
