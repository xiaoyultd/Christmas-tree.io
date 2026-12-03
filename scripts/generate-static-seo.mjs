import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { CATALOG_PRODUCTS } from '../src/data/catalogProducts.js';
import { renderCatalogPage, renderFaqPage, renderSitemap } from '../src/seo/renderStatic.js';
import {
  CATEGORIES,
  FAQ_PATH,
  SERIES_COUNT,
  jsonForHtml,
  orgGraphJson,
  pageJsonLd,
} from '../src/seo/site.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

function assertCatalog() {
  if (CATALOG_PRODUCTS.length !== SERIES_COUNT) {
    throw new Error(`Expected ${SERIES_COUNT} products, found ${CATALOG_PRODUCTS.length}`);
  }
  const counts = {};
  const ids = new Set();
  for (const product of CATALOG_PRODUCTS) {
    counts[product.category] = (counts[product.category] || 0) + 1;
    if (ids.has(product.id)) throw new Error(`Duplicate model id ${product.id}`);
    ids.add(product.id);
  }
  for (const category of CATEGORIES) {
    if (counts[category.name] !== category.count) {
      throw new Error(`${category.name} expected ${category.count} series, found ${counts[category.name] || 0}`);
    }
  }
  const unexpected = Object.keys(counts).filter((name) => !CATEGORIES.some((category) => category.name === name));
  if (unexpected.length) throw new Error(`Unexpected categories: ${unexpected.join(', ')}`);
}

function replaceBlock(html, name, inner) {
  const start = `<!-- ${name}:start -->`;
  const end = `<!-- ${name}:end -->`;
  const startAt = html.indexOf(start);
  const endAt = html.indexOf(end);
  if (startAt < 0 || endAt < 0 || endAt < startAt) {
    throw new Error(`index.html is missing ${name} markers`);
  }
  return `${html.slice(0, startAt + start.length)}\n${inner}\n${html.slice(endAt)}`;
}

function patchIndexHtml() {
  const path = join(root, 'index.html');
  let html = readFileSync(path, 'utf8');
  html = replaceBlock(html, 'org-jsonld', `<script type="application/ld+json" id="org-jsonld">\n${jsonForHtml(orgGraphJson())}\n</script>`);
  html = replaceBlock(html, 'page-jsonld', `<script type="application/ld+json" id="page-jsonld">\n${jsonForHtml(pageJsonLd('home'))}\n</script>`);
  if (html.includes('foundingDate') || html.includes('2006')) {
    throw new Error('index.html reintroduced a founding year');
  }
  writeFileSync(path, html);
}

assertCatalog();
patchIndexHtml();
writeFileSync(join(root, 'public/sitemap.xml'), renderSitemap());
writeFileSync(join(root, 'public/christmas-tree-catalog.html'), renderCatalogPage(CATALOG_PRODUCTS));
writeFileSync(join(root, `public${FAQ_PATH}`), renderFaqPage());
console.log(`generated sitemap, catalog (${CATALOG_PRODUCTS.length} series), FAQ, and homepage JSON-LD`);
