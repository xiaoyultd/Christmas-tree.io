import {
  ABOUT_DESCRIPTION,
  ABOUT_TITLE,
  ADDRESS_LINE,
  BRAND_NAME,
  CATALOG_DESCRIPTION,
  CATALOG_PATH,
  CATALOG_TITLE,
  CATEGORIES,
  CONTACT_DESCRIPTION,
  CONTACT_NAME,
  CONTACT_TITLE,
  CONTENT_DATE,
  EMAIL,
  FAQ_DESCRIPTION,
  FAQ_ITEMS,
  FAQ_PATH,
  FAQ_TITLE,
  GUIDE_PATH,
  HOME_DESCRIPTION,
  HOME_FAQS,
  HOME_TITLE,
  HOURS,
  LEGAL_NAME,
  LEGAL_NAME_ZH,
  OG_IMAGE_ALT,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_PATH,
  OG_IMAGE_WIDTH,
  ORG_ID,
  PHONE_DISPLAY,
  PHONE_TEL,
  PRODUCTS_DESCRIPTION,
  PRODUCTS_TITLE,
  SERIES_COUNT,
  SERVICES,
  SERVICES_DESCRIPTION,
  SERVICES_TITLE,
  SERVICE_STEPS,
  SITE_URL,
  SITEMAP_ROUTES,
  WEBSITE_ID,
  absoluteUrl,
  breadcrumbJson,
  catalogProductUrl,
  categoryAnchor,
  escapeHtml,
  faqJson,
  jsonForHtml,
  organizationJson,
  pageJsonLd,
  productJson,
  websiteJson,
} from './site.js';

const PAGE_STYLE = `
  body{font:16px/1.65 Georgia,serif;color:#243041;margin:0;background:#f7f4ee}
  header,main,footer{max-width:920px;margin:0 auto;padding:28px 20px}
  header{padding-top:48px}
  h1,h2,h3{color:#102039;line-height:1.2}
  h1{font-size:2.4rem;margin-bottom:0.4em}
  h2{font-size:1.6rem;margin-top:2em}
  a{color:#8d6a1f}
  nav a{margin-right:14px}
  .box{background:#fff;border-left:4px solid #d4a85a;padding:16px 18px}
  article{background:#fff;border:1px solid #e4dccb;border-radius:12px;padding:18px;margin:16px 0}
  img{max-width:100%;height:auto;border-radius:12px}
  dt{font-weight:700;color:#102039}
  footer{border-top:1px solid #ddd;color:#526073}
`.replace(/\s+/g, ' ');

function head({ title, description, path, jsonLd, type = 'website' }) {
  const url = absoluteUrl(path);
  const image = absoluteUrl(OG_IMAGE_PATH);
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
  <link rel="canonical" href="${url}">
  <link rel="icon" href="/favicon.ico" sizes="any">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <meta property="og:type" content="${type}">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:url" content="${url}">
  <meta property="og:site_name" content="${escapeHtml(BRAND_NAME)}">
  <meta property="og:image" content="${image}">
  <meta property="og:image:width" content="${OG_IMAGE_WIDTH}">
  <meta property="og:image:height" content="${OG_IMAGE_HEIGHT}">
  <meta property="og:image:alt" content="${escapeHtml(OG_IMAGE_ALT)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(title)}">
  <meta name="twitter:description" content="${escapeHtml(description)}">
  <meta name="twitter:image" content="${image}">
  <meta name="twitter:image:alt" content="${escapeHtml(OG_IMAGE_ALT)}">
  <style>${PAGE_STYLE}</style>
  <script type="application/ld+json">${jsonForHtml(jsonLd)}</script>
</head>`;
}

function nav() {
  const links = [
    ['Home', '/'],
    ['Products', '/products/'],
    ['About', '/about/'],
    ['Services', '/services/'],
    ['Contact', '/contact/'],
    ['Text catalog', CATALOG_PATH],
    ['Buyer guide', GUIDE_PATH],
    ['FAQ', FAQ_PATH],
  ];
  return `<nav aria-label="Primary">${links.map(([label, href]) => `<a href="${href}">${escapeHtml(label)}</a>`).join('')}</nav>`;
}

function nap() {
  return `<footer>
  <p>${escapeHtml(LEGAL_NAME)}<br><span lang="zh-CN">${escapeHtml(LEGAL_NAME_ZH)}</span></p>
  <p>${escapeHtml(BRAND_NAME)} · ${escapeHtml(ADDRESS_LINE)}</p>
  <p>${escapeHtml(CONTACT_NAME)} · <a href="mailto:${EMAIL}">${EMAIL}</a> · <a href="tel:${PHONE_TEL}">${escapeHtml(PHONE_DISPLAY)}</a></p>
</footer>`;
}

function catalogJson(products) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organizationJson(),
      websiteJson(),
      {
        '@type': 'CollectionPage',
        '@id': `${absoluteUrl(CATALOG_PATH)}#webpage`,
        url: absoluteUrl(CATALOG_PATH),
        name: CATALOG_TITLE,
        description: CATALOG_DESCRIPTION,
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': ORG_ID },
        inLanguage: 'en',
        dateModified: CONTENT_DATE,
        mainEntity: { '@id': `${absoluteUrl(CATALOG_PATH)}#models` },
      },
      {
        '@type': 'ItemList',
        '@id': `${absoluteUrl(CATALOG_PATH)}#models`,
        name: 'Christmas tree series',
        numberOfItems: products.length,
        itemListElement: products.map((product, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: productJson(product),
        })),
      },
      breadcrumbJson([
        { name: 'Home', url: `${SITE_URL}/` },
        { name: 'Catalog', url: absoluteUrl(CATALOG_PATH) },
      ]),
    ],
  };
}

export function renderCatalogPage(products) {
  const groups = CATEGORIES.map((category) => ({
    category,
    products: products.filter((product) => product.category === category.name),
  }));
  const sections = groups.map(({ category, products: items }) => {
    const articles = items.map((product) => {
      const quote = `/contact/?product=${encodeURIComponent(`${product.id} ${product.name}`)}`;
      const images = product.images.map((image, index) => (
        `<img src="${escapeHtml(image)}" alt="${escapeHtml(`${product.name}, model ${product.id}, photo ${index + 1}`)}" width="800" height="800" loading="lazy" decoding="async">`
      )).join('');
      const variants = (product.variants || []).map((variant) => `<li>${escapeHtml(variant)}</li>`).join('');
      return `<article id="${escapeHtml(product.id)}">
        <h3>${escapeHtml(product.id)} — ${escapeHtml(product.name)}</h3>
        ${images}
        <dl>
          <dt>Category</dt><dd>${escapeHtml(product.category)}</dd>
          <dt>Material</dt><dd>${escapeHtml(product.material)}</dd>
          <dt>Available sizes</dt><dd>${escapeHtml(product.sizes || 'Ask for the current size range')}</dd>
          <dt>Finish</dt><dd>${escapeHtml(product.finish)}</dd>
          <dt>Use</dt><dd>${escapeHtml(product.usage || 'Wholesale Christmas decoration')}</dd>
          <dt>Origin</dt><dd>${escapeHtml(product.origin)}</dd>
        </dl>
        <h4>Catalog variants</h4>
        <ul>${variants}</ul>
        <p><a href="${quote}">Request a quotation for ${escapeHtml(product.id)}</a></p>
      </article>`;
    }).join('\n');
    return `<section id="${categoryAnchor(category.name)}">
      <h2>${escapeHtml(category.name)}</h2>
      <p>${escapeHtml(category.copy)} ${category.count} series in this collection. <a href="${categoryProductsPathSafe(category.name)}">Open this collection in the visual catalog</a>.</p>
      ${articles}
    </section>`;
  }).join('\n');

  const jumps = CATEGORIES.map((category) => (
    `<li><a href="#${categoryAnchor(category.name)}">${escapeHtml(category.name)}</a> (${category.count})</li>`
  )).join('');

  return `${head({
    title: `${CATALOG_TITLE} | ${BRAND_NAME}`,
    description: CATALOG_DESCRIPTION,
    path: CATALOG_PATH,
    jsonLd: catalogJson(products),
  })}
<body>
  <header>
    ${nav()}
    <p>${escapeHtml(LEGAL_NAME)}</p>
    <h1>Christmas tree model catalog</h1>
    <p>${SERIES_COUNT} published series, model ids XY-001 through XY-106, in four collections. This page lists the specifications shown in the company catalog. Wholesale price, minimum order quantity and production timing are not fixed here; they are quoted for the selected variant and destination.</p>
  </header>
  <main>
    <div class="box">
      <p><strong>Supplier:</strong> ${escapeHtml(LEGAL_NAME)} (${escapeHtml(LEGAL_NAME_ZH)}), trading as ${escapeHtml(BRAND_NAME)}. The company is an exporter in Nansha, Guangzhou, and coordinates catalog orders with manufacturing partners.</p>
      <p><a href="mailto:${EMAIL}">${EMAIL}</a> · <a href="tel:${PHONE_TEL}">${escapeHtml(PHONE_DISPLAY)}</a> · ${escapeHtml(CONTACT_NAME)}</p>
    </div>
    <h2>Collections</h2>
    <ul>${jumps}</ul>
    ${sections}
  </main>
  ${nap()}
</body>
</html>
`;
}

function categoryProductsPathSafe(name) {
  return `/products/?category=${encodeURIComponent(name)}`;
}

export function renderFaqPage() {
  const articles = FAQ_ITEMS.map((item) => (
    `<article>
      <h2>${escapeHtml(item.question)}</h2>
      <p>${escapeHtml(item.answer)}</p>
    </article>`
  )).join('\n');
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      organizationJson(),
      {
        '@type': 'FAQPage',
        '@id': `${absoluteUrl(FAQ_PATH)}#faq`,
        url: absoluteUrl(FAQ_PATH),
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': ORG_ID },
        inLanguage: 'en',
        mainEntity: faqJson(FAQ_ITEMS).mainEntity,
      },
      breadcrumbJson([
        { name: 'Home', url: `${SITE_URL}/` },
        { name: 'FAQ', url: absoluteUrl(FAQ_PATH) },
      ]),
    ],
  };
  return `${head({
    title: FAQ_TITLE,
    description: FAQ_DESCRIPTION,
    path: FAQ_PATH,
    jsonLd,
  })}
<body>
  <header>
    ${nav()}
    <h1>Wholesale Christmas tree buyer FAQ</h1>
    <p>Answers from ${escapeHtml(LEGAL_NAME)} for importers, distributors, retailers and project buyers. Model-specific price, MOQ and lead time are confirmed in a quotation.</p>
  </header>
  <main>
    ${articles}
    <p>See also the <a href="${GUIDE_PATH}">sourcing guide</a> and the <a href="${CATALOG_PATH}">model catalog</a>.</p>
  </main>
  ${nap()}
</body>
</html>
`;
}

export function renderSitemap() {
  const urls = SITEMAP_ROUTES.map((route) => `  <url>
    <loc>${absoluteUrl(route.path)}</loc>
    <lastmod>${CONTENT_DATE}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

const SNAPSHOT_STYLE = '#seo-snapshot{font-family:Georgia,serif;color:#243041;max-width:880px;margin:0 auto;padding:32px 20px 64px;line-height:1.6}#seo-snapshot h1{font-size:2rem;line-height:1.2;color:#102039}#seo-snapshot h2{font-size:1.35rem;margin-top:1.6em;color:#102039}#seo-snapshot a{color:#8d6a1f}#seo-snapshot nav a{margin-right:12px}#seo-snapshot li{margin:.25em 0}';

function snapshot(body) {
  return `<!-- seo-snapshot:start -->
<div id="seo-snapshot">
<style>${SNAPSHOT_STYLE}</style>
${nav()}
<main>
${body}
${nap()}
</main>
</div>
<script>document.getElementById("seo-snapshot").remove();</script>
<!-- seo-snapshot:end -->`;
}

function faqBlock(items) {
  return items.map((item) => `<section><h3>${escapeHtml(item.question)}</h3><p>${escapeHtml(item.answer)}</p></section>`).join('\n');
}

export function renderSnapshot(id, products = []) {
  if (id === 'home') {
    const collections = CATEGORIES.map((category) => (
      `<li><a href="${CATALOG_PATH}#${categoryAnchor(category.name)}">${escapeHtml(category.name)}</a> — ${category.count} series. ${escapeHtml(category.copy)}</li>`
    )).join('');
    return snapshot(`
      <p>${escapeHtml(BRAND_NAME)} · ${escapeHtml(LEGAL_NAME)}</p>
      <h1>Christmas trees built for retail.</h1>
      <p>A focused wholesale collection for importers, distributors, retailers and commercial projects. Explore ${SERIES_COUNT} product series with size, material and variant details ready for quotation.</p>
      <p>OEM and private-label requests are reviewed against the selected design. Price, minimum order quantity and lead time are quoted per order.</p>
      <h2>Settings buyers ask about</h2>
      <p>The homepage shows catalog-style trees placed in a living room, a bedroom, an apartment entry, a covered porch, a front yard and driveway, a supermarket aisle, a hotel lobby, a restaurant, an office reception, a shopping-mall atrium, a church, an exhibition hall, a civic plaza, and a park. These pictures are display settings. They are not a weather rating, a size rating, or a promise that every model fits every room. Published sizes stay on each catalog series.</p>
      <h2>Four collections</h2>
      <ul>${collections}</ul>
      <p><a href="/products/">Open the visual catalog</a> · <a href="${CATALOG_PATH}">Read the full model list</a></p>
      <h2>Wholesale Christmas decorations FAQ</h2>
      ${faqBlock(HOME_FAQS)}
      <p><a href="${FAQ_PATH}">Read the full buyer FAQ</a> · <a href="${GUIDE_PATH}">Read the sourcing guide</a></p>
    `);
  }
  if (id === 'products') {
    const items = products.map((product) => (
      `<li><a href="${catalogProductUrl(product.id)}">${escapeHtml(product.id)}</a> — ${escapeHtml(product.name)} (${escapeHtml(product.category)}; ${escapeHtml(product.material)}; ${escapeHtml(product.sizes || 'sizes on request')})</li>`
    )).join('');
    return snapshot(`
      <h1>Wholesale Christmas Tree Catalog</h1>
      <p>${escapeHtml(PRODUCTS_DESCRIPTION)}</p>
      <p><a href="${CATALOG_PATH}">Open the full text catalog</a> for photos, finishes and variants. <a href="/contact/">Request a quotation</a>.</p>
      <h2>All ${products.length} series</h2>
      <ul>${items}</ul>
    `);
  }
  if (id === 'about') {
    return snapshot(`
      <h1>A practical export partner for Christmas tree buyers.</h1>
      <p>We connect international buyers with a focused Christmas tree catalog and coordinate product selection, specification, packaging and export communication with our manufacturing partners.</p>
      <p>${escapeHtml(LEGAL_NAME)} is an import and export company. That is not a claim of owning every factory behind the catalog. The role is to help buyers identify suitable products and coordinate the commercial details with the manufacturers that can produce them.</p>
      <p>The catalog presents ${SERIES_COUNT} Christmas tree series in four collections: luxury decorated trees, green trees, snow-flocked trees and tabletop models.</p>
      <p><a href="/products/">Explore the catalog</a> · <a href="${GUIDE_PATH}">Read the sourcing guide</a> · <a href="/contact/">Talk to the team</a></p>
    `);
  }
  if (id === 'services') {
    const blocks = SERVICES.map((service) => {
      const points = service.points.map((point) => `<li>${escapeHtml(point)}</li>`).join('');
      return `<section><h2>${escapeHtml(service.title)}</h2><p>${escapeHtml(service.description)}</p><ul>${points}</ul></section>`;
    }).join('\n');
    const steps = SERVICE_STEPS.map(([num, title, text]) => `<li><strong>${escapeHtml(num)} ${escapeHtml(title)}.</strong> ${escapeHtml(text)}</li>`).join('');
    return snapshot(`
      <h1>B2B Export Services</h1>
      <p>${escapeHtml(SERVICES_DESCRIPTION)}</p>
      ${blocks}
      <h2>How an inquiry moves forward</h2>
      <ol>${steps}</ol>
      <p><a href="/contact/">Start an inquiry</a> · <a href="${CATALOG_PATH}">Browse model numbers</a></p>
    `);
  }
  if (id === 'contact') {
    return snapshot(`
      <h1>Request a wholesale quotation</h1>
      <p>Send the Christmas tree models, quantity, destination and delivery window. ${escapeHtml(CONTACT_NAME)} replies with a quotation for the confirmed specification.</p>
      <h2>Contact details</h2>
      <ul>
        <li>Email: <a href="mailto:${EMAIL}">${EMAIL}</a></li>
        <li>Phone / WhatsApp: <a href="tel:${PHONE_TEL}">${escapeHtml(PHONE_DISPLAY)}</a></li>
        <li>Contact: ${escapeHtml(CONTACT_NAME)}</li>
        <li>Office: ${escapeHtml(ADDRESS_LINE)}</li>
        <li>Hours: ${escapeHtml(HOURS)}. Weekend inquiries are answered on Monday.</li>
        <li>Company: ${escapeHtml(LEGAL_NAME)} (<span lang="zh-CN">${escapeHtml(LEGAL_NAME_ZH)}</span>)</li>
      </ul>
    `);
  }
  throw new Error(`No snapshot for ${id}`);
}

export function routeMeta(id) {
  const route = {
    home: { title: HOME_TITLE, description: HOME_DESCRIPTION },
    products: { title: PRODUCTS_TITLE, description: PRODUCTS_DESCRIPTION },
    about: { title: ABOUT_TITLE, description: ABOUT_DESCRIPTION },
    services: { title: SERVICES_TITLE, description: SERVICES_DESCRIPTION },
    contact: { title: CONTACT_TITLE, description: CONTACT_DESCRIPTION },
  }[id];
  if (!route) throw new Error(`No meta for ${id}`);
  return { ...route, jsonLd: pageJsonLd(id) };
}
