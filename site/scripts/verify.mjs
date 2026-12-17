import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const pages = [];
function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) walk(path);
    else if (entry.name === 'index.html') pages.push(path);
  }
}
walk(root);
const searchIndex = JSON.parse(readFileSync(join(root, 'search-index.json'), 'utf8'));
const sampleHrefs = new Set(searchIndex.filter((entry) => entry.verification === 'sample').map((entry) => entry.href));

const errors = [];
const titles = new Map();
const descriptions = new Map();
let forms = 0;
let noindexCount = 0;

function hrefExists(href) {
  let value = href.split('#')[0].split('?')[0];
  if (!value.startsWith('/')) return true;
  if (value.startsWith('/_astro/')) return existsSync(join(root, value));
  if (/\.[a-z0-9]{2,5}$/i.test(value)) return existsSync(join(root, value));
  const clean = value.replace(/^\/|\/$/g, '');
  return existsSync(join(root, clean, 'index.html')) || existsSync(join(root, clean));
}

for (const file of pages) {
  const html = readFileSync(file, 'utf8');
  const rel = '/' + file.slice(root.length + 1).replace(/index\.html$/, '');
  const title = (html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? '').replace(/<[^>]+>/g, '').trim();
  const description = html.match(/<meta name="description" content="([^"]*)"/i)?.[1] ?? '';
  if (!title) errors.push(`${rel}: empty title`);
  if (title.length > 60) errors.push(`${rel}: title ${title.length} > 60`);
  if (description.length < 140 || description.length > 155) errors.push(`${rel}: description ${description.length}`);
  if (!description) errors.push(`${rel}: empty description`);
  if (titles.has(title)) errors.push(`${rel}: duplicate title with ${titles.get(title)}`);
  titles.set(title, rel);
  if (descriptions.has(description)) errors.push(`${rel}: duplicate description with ${descriptions.get(description)}`);
  descriptions.set(description, rel);
  const h1Count = (html.match(/<h1\b/gi) || []).length;
  if (h1Count !== 1) errors.push(`${rel}: h1 count ${h1Count}`);
  if (!/<link rel="canonical" href="https:\/\/peptidesapi\.co\//.test(html) && rel !== '/admin/') errors.push(`${rel}: canonical missing or not absolute`);
  if (/name="robots" content="noindex/.test(html)) noindexCount += 1;
  if (rel !== '/admin/' && /name="robots" content="noindex/.test(html) && !sampleHrefs.has(rel)) errors.push(`${rel}: unexpected noindex`);
  if (html.includes('<form')) forms += 1;
  for (const block of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(block[1]); } catch { errors.push(`${rel}: invalid JSON-LD`); }
  }
  for (const match of html.matchAll(/href="([^"]+)"/g)) {
    const href = match[1];
    if (!href.startsWith('/') || href.startsWith('//')) continue;
    if (!hrefExists(href)) errors.push(`${rel}: broken internal link ${href}`);
  }
}

const sitemap = readFileSync(join(root, 'sitemap.xml'), 'utf8');
const sitemapUrls = (sitemap.match(/<loc>/g) || []).length;
const indexable = pages.length - noindexCount;
if (sitemapUrls !== indexable) errors.push(`sitemap ${sitemapUrls}, indexable pages ${indexable}`);
if (searchIndex.length < 1) errors.push('search index is empty');

console.log(JSON.stringify({
  htmlPages: pages.length,
  indexable,
  sitemapUrls,
  searchRecords: searchIndex.length,
  forms,
  noindexCount,
  errors,
}, null, 2));
if (errors.length) process.exit(1);
