import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { CATALOG_PRODUCTS } from '../src/data/catalogProducts.js';
import { renderSnapshot, routeMeta } from '../src/seo/renderStatic.js';
import {
  CATALOG_PATH,
  FAQ_ITEMS,
  OG_IMAGE_PATH,
  SERIES_COUNT,
  SITE_URL,
  SPA_ROUTES,
  escapeHtml,
  jsonForHtml,
} from '../src/seo/site.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const template = readFileSync(join(dist, 'index.html'), 'utf8');

function replaceMeta(html, attribute, key, content) {
  const pattern = new RegExp(`<meta\\s+${attribute}="${key}"\\s+content="[^"]*"\\s*/?>`);
  if (!pattern.test(html)) throw new Error(`Built HTML is missing meta ${attribute}="${key}"`);
  return html.replace(pattern, `<meta ${attribute}="${key}" content="${escapeHtml(content)}" />`);
}

function renderRoute(route) {
  const meta = routeMeta(route.id);
  let html = template.replace(/<!-- seo-snapshot:start -->[\s\S]*?<!-- seo-snapshot:end -->\s*/g, '');
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(meta.title)}</title>`);
  html = replaceMeta(html, 'name', 'description', meta.description);
  html = replaceMeta(html, 'property', 'og:title', meta.title);
  html = replaceMeta(html, 'property', 'og:description', meta.description);
  html = replaceMeta(html, 'property', 'og:url', `${SITE_URL}${route.path}`);
  html = replaceMeta(html, 'name', 'twitter:title', meta.title);
  html = replaceMeta(html, 'name', 'twitter:description', meta.description);
  html = html.replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${SITE_URL}${route.path}" />`);
  const json = `<script type="application/ld+json" id="page-jsonld">\n${jsonForHtml(meta.jsonLd)}\n</script>`;
  if (!html.includes('id="page-jsonld"')) throw new Error('Built HTML is missing #page-jsonld');
  html = html.replace(/<script type="application\/ld\+json" id="page-jsonld">[\s\S]*?<\/script>/, json);
  if (!html.includes('</body>')) throw new Error('Built HTML is missing </body>');
  html = html.replace('</body>', `${renderSnapshot(route.id, CATALOG_PRODUCTS)}\n</body>`);
  return html;
}

for (const route of SPA_ROUTES) {
  const html = renderRoute(route);
  const target = join(dist, route.file);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, html);
}

function readDist(file) {
  const path = join(dist, file);
  if (!existsSync(path)) throw new Error(`Missing ${file}`);
  return readFileSync(path, 'utf8');
}

const home = readDist('index.html');
const products = readDist('products/index.html');
const about = readDist('about/index.html');
const services = readDist('services/index.html');
const contact = readDist('contact/index.html');
const catalog = readDist('christmas-tree-catalog.html');
const faq = readDist('christmas-tree-wholesale-faq.html');
const robots = readDist('robots.txt');
const cname = readDist('CNAME').trim();
const llms = readDist('llms.txt');

const checks = [
  [home.includes('foundingDate') || products.includes('foundingDate'), 'foundingDate leaked into HTML'],
  [home.includes('>2006<') || llms.includes('2006'), '2006 leaked into published facts'],
  [!home.includes(OG_IMAGE_PATH) || !home.includes('og:image'), 'homepage is missing og:image'],
  [!home.includes('rel="canonical" href="https://yucorexmastree.com/"'), 'homepage canonical'],
  [!products.includes('rel="canonical" href="https://yucorexmastree.com/products/"'), 'products canonical'],
  [!about.includes('rel="canonical" href="https://yucorexmastree.com/about/"'), 'about canonical'],
  [!services.includes('id="seo-snapshot"') || !contact.includes('id="seo-snapshot"'), 'route snapshot missing'],
  [!products.includes('XY-001') || !products.includes('XY-106'), 'products snapshot is missing model ids'],
  [(products.match(/<li><a href="https:\/\/yucorexmastree.com\/christmas-tree-catalog.html#XY-/g) || []).length !== SERIES_COUNT, 'products snapshot model count'],
  [!existsSync(join(dist, 'products/catalog-001-1.webp')), 'product image was overwritten'],
  [!existsSync(join(dist, 'favicon.ico')), 'favicon.ico missing from dist'],
  [cname !== 'yucorexmastree.com', `CNAME is ${JSON.stringify(cname)}`],
  [(catalog.match(/<article id="XY-/g) || []).length !== SERIES_COUNT, 'catalog article count'],
  [FAQ_ITEMS.some((item) => !faq.includes(item.question) || !faq.includes(item.answer)), 'FAQ page drifted from shared answers'],
  [!robots.includes('Sitemap: https://yucorexmastree.com/sitemap.xml'), 'robots sitemap'],
  [!llms.includes(CATALOG_PATH) || !llms.includes('广州市小彧进出口有限公司'), 'llms.txt facts'],
  [!home.includes('/assets/'), 'built asset reference missing'],
];

const failures = checks.filter(([failed]) => failed).map(([, message]) => message);
if (failures.length) {
  throw new Error(`SEO verification failed:\n- ${failures.join('\n- ')}`);
}

console.log(`prerendered ${SPA_ROUTES.length} routes and verified crawlable facts`);
