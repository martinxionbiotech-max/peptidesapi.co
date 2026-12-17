// Cloudflare Pages middleware: map each database subdomain onto its portal
// path in the single Astro build. Root-domain utility pages stay global.
const PORTAL_HOSTS = {
  'data.peptidesapi.co': 'data',
  'research.peptidesapi.co': 'research',
  'tech.peptidesapi.co': 'tech',
  'market.peptidesapi.co': 'market',
};

const GLOBAL_PREFIXES = ['/search/', '/about/', '/sources/', '/contact/', '/assets/', '/search-index.json', '/sitemap.xml', '/robots.txt', '/llms.txt'];

export async function onRequest(context) {
  const requestUrl = new URL(context.request.url);

  if (requestUrl.hostname === 'www.peptidesapi.co') {
    requestUrl.hostname = 'peptidesapi.co';
    return Response.redirect(requestUrl.toString(), 301);
  }

  const portal = PORTAL_HOSTS[requestUrl.hostname];
  if (!portal) return context.next();

  const pathname = requestUrl.pathname;
  const isGlobal = GLOBAL_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(prefix));
  if (isGlobal) return context.next();

  if (pathname === '/' || pathname === '') {
    requestUrl.pathname = `/${portal}/`;
  } else if (!pathname.startsWith(`/${portal}/`) && pathname !== `/${portal}`) {
    requestUrl.pathname = `/${portal}${pathname}`;
  }

  if (context.env?.ASSETS) {
    return context.env.ASSETS.fetch(new Request(requestUrl.toString(), context.request));
  }
  return context.next();
}
