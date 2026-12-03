export const SITE_URL = 'https://yucorexmastree.com';
export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const OG_IMAGE_PATH = '/og-image.png';
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;
export const OG_IMAGE_ALT = 'Christmas Tree House — wholesale Christmas trees and decorations from Guangzhou Xiaoyu Import & Export Co., Ltd.';
export const CONTENT_DATE = '2026-12-03';

export const LEGAL_NAME = 'Guangzhou Xiaoyu Import & Export Co., Ltd.';
export const LEGAL_NAME_ZH = '广州市小彧进出口有限公司';
export const BRAND_NAME = 'Christmas Tree House';
export const EMAIL = 'summer@yucore.ltd';
export const PHONE_DISPLAY = '+86 150 1848 5957';
export const PHONE_TEL = '+8615018485957';
export const PHONE_SCHEMA = '+86-150-1848-5957';
export const CONTACT_NAME = 'Ms. Summer';
export const STREET = 'A256, 1st Floor, Shop 114, No. 3 & 4, Zhongjing 4th Street';
export const ADDRESS_LINE = `${STREET}, Nansha District, Guangzhou, China`;
export const HOURS = 'Mon–Fri: 9:00 AM – 6:00 PM (CST)';

export const HOME_TITLE = 'Wholesale Christmas Trees & Decorations | Christmas Tree House';
export const HOME_DESCRIPTION = 'Wholesale Christmas trees, ornaments and holiday decorations from Guangzhou Xiaoyu Import & Export Co., Ltd. in Nansha, Guangzhou. OEM/ODM quotations on request.';

export const PRODUCTS_TITLE = 'Wholesale Christmas Tree Catalog | 106 Series';
export const PRODUCTS_DESCRIPTION = '106 artificial Christmas tree series in four collections: luxury decorated, green, snow flocked and tabletop. Materials, sizes and variants for wholesale quotation.';

export const ABOUT_TITLE = 'About Guangzhou Xiaoyu Import & Export';
export const ABOUT_DESCRIPTION = 'Guangzhou Xiaoyu Import & Export Co., Ltd. helps buyers choose Christmas tree models and coordinate specifications, packaging and export from Nansha, Guangzhou.';

export const SERVICES_TITLE = 'Christmas Tree Wholesale Services | OEM & Export';
export const SERVICES_DESCRIPTION = 'OEM/ODM, private label, catalog supply, quality checks and export shipping for Christmas tree buyers. Price, MOQ and timing are confirmed per order.';

export const CONTACT_TITLE = 'Contact Christmas Tree House | Wholesale Quotes';
export const CONTACT_DESCRIPTION = 'Request a Christmas tree wholesale quotation from Ms. Summer in Nansha, Guangzhou. Email summer@yucore.ltd or call +86 150 1848 5957.';

export const CATALOG_PATH = '/christmas-tree-catalog.html';
export const CATALOG_TITLE = 'Christmas Tree Model Catalog (XY-001 to XY-106)';
export const CATALOG_DESCRIPTION = 'Published wholesale catalog of 106 Christmas tree series from Guangzhou Xiaoyu Import & Export Co., Ltd., with model id, material, sizes, finish and variants. Prices are quoted per order.';

export const FAQ_PATH = '/christmas-tree-wholesale-faq.html';
export const FAQ_TITLE = 'Wholesale Christmas Tree FAQ | Christmas Tree House';
export const FAQ_DESCRIPTION = 'B2B answers on Christmas tree products, OEM/ODM, samples, MOQ, production timing, quality checks and shipping from Guangzhou Xiaoyu Import & Export Co., Ltd.';

export const GUIDE_PATH = '/wholesale-christmas-trees.html';
export const GUIDE_TITLE = 'Wholesale Christmas Trees from China | B2B Sourcing Guide';
export const GUIDE_DESCRIPTION = 'How importers and retailers source artificial Christmas trees from Guangzhou Xiaoyu: specifications to include in an RFQ, customization, quality checks, seasonal timing and shipping.';

export const CATEGORIES = [
  {
    name: 'Luxury Christmas Trees',
    count: 49,
    image: '/products/catalog-001-1.webp',
    copy: 'Decorated statement trees developed for retail displays, hospitality and premium seasonal programs.',
  },
  {
    name: 'Green Christmas Trees',
    count: 21,
    image: '/products/catalog-052-1.webp',
    copy: 'Classic green profiles in varied heights, tip structures and finishes for broad commercial use.',
  },
  {
    name: 'Snow Flocked Trees',
    count: 10,
    image: '/products/catalog-071-1.webp',
    copy: 'Winter-led flocked designs for immersive store, event and residential collections.',
  },
  {
    name: 'Tabletop & Mini Trees',
    count: 26,
    image: '/products/catalog-084-1.webp',
    copy: 'Compact, decorated products designed for shelves, desks, gifting and impulse retail.',
  },
];

export const SERIES_COUNT = CATEGORIES.reduce((total, category) => total + category.count, 0);

export const FAQ_ITEMS = [
  {
    home: true,
    question: 'What Christmas products do you supply?',
    answer: 'We supply artificial Christmas trees, including full-size, slim, pencil, desktop, pre-lit, flocked and specialty models, plus ornaments, LED lights and coordinated holiday decoration kits.',
  },
  {
    home: true,
    question: 'Do you offer OEM, ODM and private-label production?',
    answer: 'Yes. B2B buyers can request custom tree specifications, colors, lighting, ornaments, branding and retail or bulk packaging. Feasibility and minimum quantities depend on the design.',
  },
  {
    home: true,
    question: 'Who do you work with?',
    answer: 'We serve importers, distributors, wholesalers, retailers, e-commerce brands, event contractors and commercial decoration projects worldwide.',
  },
  {
    home: true,
    question: 'What is the minimum order quantity?',
    answer: 'MOQ varies by product, size, material and customization. Standard products can support more flexible order quantities; custom molds, colors and packaging usually require higher quantities.',
  },
  {
    home: false,
    question: 'Can I order a sample?',
    answer: 'Sample availability, cost and delivery time depend on the model. Send the target specification and destination for confirmation.',
  },
  {
    home: true,
    question: 'How long does production take?',
    answer: 'Lead time depends on the product mix, order size, customization and seasonal capacity. Buyers should send the target quantity and required delivery date for a current production and shipping plan.',
  },
  {
    home: false,
    question: 'How is quality controlled?',
    answer: 'Quality control can cover approved samples, dimensions, appearance, stability, lighting functions, packaging and carton marks. Destination-market compliance requirements should be specified before production.',
  },
  {
    home: true,
    question: 'Can you arrange international shipping?',
    answer: 'Yes. We support export documentation and international shipping by sea, air or express, depending on volume, destination and timing.',
  },
  {
    home: false,
    question: 'How do I request a quotation?',
    answer: `Email ${EMAIL} with the product reference, quantity, destination and required delivery date, or call or WhatsApp ${PHONE_DISPLAY}. ${CONTACT_NAME} handles wholesale inquiries for ${LEGAL_NAME}.`,
  },
];

export const HOME_FAQS = FAQ_ITEMS.filter((item) => item.home);

export const SERVICES = [
  {
    title: 'OEM / ODM Custom Production',
    description: 'Request custom specifications on catalog Christmas trees, or a private-label version of an existing model. Color, size, lighting, labeling and packaging are confirmed against the design and quantity before an order is placed.',
    points: ['Private label and logo printing', 'Custom color and size specifications', 'Packaging options for retail or bulk', 'Sample confirmation before bulk production'],
  },
  {
    title: 'Bulk Wholesale Supply',
    description: 'Order from the 106-series Christmas tree catalog for import, retail and project programs. Pricing is quoted by model, quantity and destination. Mixed models can be discussed when the order is planned.',
    points: ['FOB or CIF quotations', 'MOQ confirmed per model', 'Mixed-model orders on request', 'Volume discussed in the quotation'],
  },
  {
    title: 'Quality Control & Inspection',
    description: 'Quality checks can cover the approved sample, dimensions, appearance, stability, lighting, packaging and carton marks. Destination-market requirements should be specified before production.',
    points: ['Sample approval before bulk production', 'Inspection points agreed per order', 'Third-party inspection can be arranged', 'Follow-up with the order contact'],
  },
  {
    title: 'Global Logistics & Shipping',
    description: 'Export documentation and shipping from Guangzhou can be arranged by sea, air or express, depending on volume, destination and timing. Incoterms such as FOB, CIF, DAP or DDP are confirmed in the quotation.',
    points: ['Sea freight (LCL and FCL)', 'Air freight and express for smaller shipments', 'Incoterms confirmed per order', 'Shipping documentation support'],
  },
  {
    title: 'Sourcing & Procurement',
    description: 'If a Christmas decoration is not in the current catalog, send the specification and we will check whether manufacturing partners can supply it. Availability depends on the item and the quantity.',
    points: ['Product search on request', 'Specification matching', 'Quotation when an item is available', 'Coordination with manufacturing partners'],
  },
  {
    title: 'Repeat Buyer Support',
    description: 'Repeat buyers work with the same contact, Ms. Summer, and can ask for updates when the seasonal catalog changes.',
    points: [`Direct contact with ${CONTACT_NAME}`, 'Seasonal catalog updates', 'Ongoing order coordination', 'Quotations for follow-up programs'],
  },
];

export const SERVICE_STEPS = [
  ['01', 'Send Inquiry', 'Tell us the models, quantity, destination and delivery window.'],
  ['02', 'Get Quotation', 'We reply with pricing and availability for the confirmed specification.'],
  ['03', 'Approve Sample', 'Confirm the selected sample before a bulk order when a sample is required.'],
  ['04', 'Production & Delivery', 'Coordinate production, packing and the shipping method agreed in the order.'],
];

export const SPA_ROUTES = [
  { id: 'home', path: '/', file: 'index.html', title: HOME_TITLE, description: HOME_DESCRIPTION },
  { id: 'products', path: '/products/', file: 'products/index.html', title: PRODUCTS_TITLE, description: PRODUCTS_DESCRIPTION },
  { id: 'about', path: '/about/', file: 'about/index.html', title: ABOUT_TITLE, description: ABOUT_DESCRIPTION },
  { id: 'services', path: '/services/', file: 'services/index.html', title: SERVICES_TITLE, description: SERVICES_DESCRIPTION },
  { id: 'contact', path: '/contact/', file: 'contact/index.html', title: CONTACT_TITLE, description: CONTACT_DESCRIPTION },
];

export const SITEMAP_ROUTES = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: CATALOG_PATH, changefreq: 'weekly', priority: '0.9' },
  { path: '/products/', changefreq: 'weekly', priority: '0.9' },
  { path: GUIDE_PATH, changefreq: 'monthly', priority: '0.8' },
  { path: '/services/', changefreq: 'monthly', priority: '0.8' },
  { path: FAQ_PATH, changefreq: 'monthly', priority: '0.7' },
  { path: '/contact/', changefreq: 'monthly', priority: '0.7' },
  { path: '/about/', changefreq: 'monthly', priority: '0.6' },
];

export function categoryAnchor(name) {
  return name.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export function categoryProductsPath(name) {
  return `/products/?category=${encodeURIComponent(name)}`;
}

export function absoluteUrl(path) {
  if (!path) return `${SITE_URL}/`;
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

export function catalogProductUrl(id) {
  return `${absoluteUrl(CATALOG_PATH)}#${id}`;
}

export function normalizePath(path) {
  if (!path) return '/';
  const base = path.split('?')[0].split('#')[0];
  if (base.length > 1 && base.endsWith('/')) return base.slice(0, -1);
  return base || '/';
}

export function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function jsonForHtml(value) {
  return JSON.stringify(value, null, 2).replace(/</g, '\\u003c');
}

export function organizationJson() {
  return {
    '@type': ['Organization', 'WholesaleStore'],
    '@id': ORG_ID,
    name: LEGAL_NAME,
    legalName: LEGAL_NAME,
    alternateName: [BRAND_NAME, LEGAL_NAME_ZH],
    url: `${SITE_URL}/`,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/apple-touch-icon.png`,
    },
    image: absoluteUrl(OG_IMAGE_PATH),
    email: EMAIL,
    telephone: PHONE_SCHEMA,
    description: 'Guangzhou import and export company supplying artificial Christmas trees, ornaments, LED lights and holiday decorations to wholesale buyers, with OEM/ODM, private-label packaging and export coordination.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${STREET}, Nansha District`,
      addressLocality: 'Guangzhou',
      addressRegion: 'Guangdong',
      addressCountry: 'CN',
    },
    contactPoint: [{
      '@type': 'ContactPoint',
      contactType: 'sales',
      name: CONTACT_NAME,
      email: EMAIL,
      telephone: PHONE_SCHEMA,
      areaServed: 'Worldwide',
    }],
    areaServed: 'Worldwide',
    knowsAbout: [
      'Artificial Christmas trees',
      'Pre-lit Christmas trees',
      'Flocked Christmas trees',
      'Tabletop Christmas trees',
      'Christmas ornaments',
      'LED Christmas lights',
      'OEM holiday decorations',
      'Private label packaging',
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Christmas tree wholesale catalog',
      url: absoluteUrl(CATALOG_PATH),
      numberOfItems: SERIES_COUNT,
      itemListElement: CATEGORIES.map((category) => ({
        '@type': 'OfferCatalog',
        name: category.name,
        numberOfItems: category.count,
        url: `${absoluteUrl(CATALOG_PATH)}#${categoryAnchor(category.name)}`,
      })),
    },
  };
}

export function websiteJson() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: BRAND_NAME,
    alternateName: LEGAL_NAME,
    description: 'Wholesale Christmas trees and holiday decorations from Guangzhou Xiaoyu Import & Export Co., Ltd.',
    publisher: { '@id': ORG_ID },
    inLanguage: 'en',
  };
}

export function orgGraphJson() {
  return {
    '@context': 'https://schema.org',
    '@graph': [organizationJson(), websiteJson()],
  };
}

export function breadcrumbJson(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function faqJson(items) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

function webPage({ id, path, title, description, type = 'WebPage' }) {
  return {
    '@type': type,
    '@id': `${absoluteUrl(path)}#webpage`,
    url: absoluteUrl(path),
    name: title,
    description,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORG_ID },
    inLanguage: 'en',
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: absoluteUrl(OG_IMAGE_PATH),
    },
  };
}

export function pageJsonLd(id) {
  if (id === 'home') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        webPage({ id, path: '/', title: HOME_TITLE, description: HOME_DESCRIPTION }),
        faqJson(HOME_FAQS),
      ],
    };
  }
  if (id === 'products') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          ...webPage({ id, path: '/products/', title: PRODUCTS_TITLE, description: PRODUCTS_DESCRIPTION, type: 'CollectionPage' }),
          mainEntity: {
            '@type': 'ItemList',
            name: 'Christmas tree collections',
            numberOfItems: CATEGORIES.length,
            itemListElement: CATEGORIES.map((category, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              name: category.name,
              description: category.copy,
              url: `${absoluteUrl(CATALOG_PATH)}#${categoryAnchor(category.name)}`,
            })),
          },
        },
        breadcrumbJson([
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'Products', url: `${SITE_URL}/products/` },
        ]),
      ],
    };
  }
  if (id === 'about') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        webPage({ id, path: '/about/', title: ABOUT_TITLE, description: ABOUT_DESCRIPTION, type: 'AboutPage' }),
        breadcrumbJson([
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'About', url: `${SITE_URL}/about/` },
        ]),
      ],
    };
  }
  if (id === 'services') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        webPage({ id, path: '/services/', title: SERVICES_TITLE, description: SERVICES_DESCRIPTION }),
        {
          '@type': 'ItemList',
          name: 'Export services',
          numberOfItems: SERVICES.length,
          itemListElement: SERVICES.map((service, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            item: {
              '@type': 'Service',
              name: service.title,
              description: service.description,
              provider: { '@id': ORG_ID },
              areaServed: 'Worldwide',
            },
          })),
        },
        breadcrumbJson([
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'Services', url: `${SITE_URL}/services/` },
        ]),
      ],
    };
  }
  if (id === 'contact') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          ...webPage({ id, path: '/contact/', title: CONTACT_TITLE, description: CONTACT_DESCRIPTION, type: 'ContactPage' }),
          mainEntity: { '@id': ORG_ID },
        },
        breadcrumbJson([
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'Contact', url: `${SITE_URL}/contact/` },
        ]),
      ],
    };
  }
  throw new Error(`Unknown page id: ${id}`);
}

export function productJson(product) {
  const images = product.images.map((image) => absoluteUrl(image));
  const sizeText = product.sizes || 'Ask for the current size range';
  return {
    '@type': 'Product',
    sku: product.id,
    mpn: product.id,
    name: product.name,
    category: product.category,
    image: images,
    url: catalogProductUrl(product.id),
    brand: {
      '@type': 'Brand',
      name: BRAND_NAME,
    },
    description: `${product.name}. ${product.usage || 'Wholesale Christmas tree.'} Material: ${product.material}. Sizes: ${sizeText}. Finish: ${product.finish}. Origin: ${product.origin}. Wholesale price, MOQ and lead time are quoted per order.`,
    additionalProperty: [
      { '@type': 'PropertyValue', name: 'Material', value: product.material },
      { '@type': 'PropertyValue', name: 'Available sizes', value: sizeText },
      { '@type': 'PropertyValue', name: 'Finish', value: product.finish },
      { '@type': 'PropertyValue', name: 'Origin', value: product.origin },
    ],
    seller: { '@id': ORG_ID },
  };
}
