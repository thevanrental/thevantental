import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const distDir = path.join(root, 'client-dist');
const serverEntry = path.join(root, 'server-dist', 'entry-server.js');
const { render } = await import(serverEntry);
const citiesSrc = fs.readFileSync(path.join(root, 'client/src/data/cities.ts'), 'utf-8');
const airportsSrc = fs.readFileSync(path.join(root, 'client/src/data/airports.ts'), 'utf-8');

function extractBlocks(src, arrayName) {
  const items = [];
  const re = /\{([^{}]*(?:\{[^{}]*\}[^{}]*)*)\}/g;
  let m;
  while ((m = re.exec(src))) {
    const block = m[1];
    const get = (key) => {
      const r = new RegExp(`${key}:\\s*['\`]([^'\`]+)['\`]`);
      const match = block.match(r);
      return match ? match[1] : '';
    };
    const slug = get('slug');
    if (!slug) continue;
    items.push({
      slug,
      name: get('name'),
      code: get('code'),
      useCase: get('useCase'),
      landmark: get('landmark'),
      nearestAirport: get('nearestAirport'),
      heroImage: get('heroImage'),
      city: get('city'),
    });
  }
  return items;
}

const cities = extractBlocks(citiesSrc);
const airports = extractBlocks(airportsSrc);

const BASE = 'https://thevanrental.com';
const OG_IMAGE = `${BASE}/images/crew.jpeg`;

const staticRoutes = [
  {
    route: '/',
    title: 'Premium Vehicle Rental in Orange County | The Van Rental',
    description: 'Mercedes-Benz GLC, GLE, and Sprinter rentals from Brea, Orange County, with airport delivery to SNA, LAX, LGB, and ONT.',
    ogImage: `${BASE}/images/gle-front.jpg`,
    structuredData: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebSite',
          '@id': `${BASE}/#website`,
          name: 'The Van Rental',
          url: `${BASE}/`,
          inLanguage: 'en-US',
          publisher: { '@id': `${BASE}/#business` },
        },
        {
          '@type': 'FAQPage',
          '@id': `${BASE}/#faq`,
          mainEntity: [
            ['Where is The Van Rental based?', 'The Van Rental is based in Brea, Orange County, California, and delivers vehicles across Orange County, Los Angeles, the Inland Empire, and nearby Southern California communities.'],
            ['Does The Van Rental deliver vehicles to Southern California airports?', 'Yes. Airport delivery is available for LAX, John Wayne Airport (SNA), Ontario International Airport (ONT), and Long Beach Airport (LGB).'],
            ['How do I book a vehicle?', 'Choose a vehicle on thevanrental.com and continue to its linked Turo or UpCar listing to confirm current pricing and availability.'],
            ['What vehicles are available?', 'The fleet includes Mercedes-Benz Sprinter Cargo and Crew vans, GLE and GLC SUVs, a Chevrolet Silverado 1500 LTZ, and a Toyota Grand Highlander Hybrid.'],
            ['Is The Van Rental highly rated?', 'As shown on the linked Turo host profile in September 2026, The Van Rental is operated by a Turo All-Star Host with a 5.0 rating, 579 reviews, and 638 completed trips.'],
          ].map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })),
        },
      ],
    },
  },
  {
    route: '/trucks',
    title: 'Chevy Silverado Rental in Orange County | The Van Rental',
    description: 'Rent a 2022 Chevrolet Silverado 1500 LTZ in Southern California. 3.0L Duramax diesel, towing package, backup cameras, parking sensors. Book on Turo.',
    ogImage: `${BASE}/images/silverado.jpeg`,
  },
  {
    route: '/vans',
    title: 'Mercedes Sprinter & Cargo Van Rental in Orange County | The Van Rental',
    description: 'Rent a Mercedes Cargo, Crew, or 9-passenger Sprinter van from Brea, Orange County. Airport delivery to SNA, LAX, LGB, and ONT.',
    ogImage: `${BASE}/images/cargo.jpeg`,
  },
  {
    route: '/suvs',
    title: 'Mercedes GLC & GLE Rental in Orange County | The Van Rental',
    description: 'Rent a Mercedes-Benz GLC or GLE SUV from Brea, Orange County, for airport arrivals, business travel, family trips, and California drives.',
    ogImage: `${BASE}/images/glcsilver.jpeg`,
  },
  {
    route: '/mercedes-gle',
    title: '2022 Mercedes-Benz GLE 350 Rental in Brea, CA | The Van Rental',
    description: 'Rent a 2022 Mercedes-Benz GLE 350 in Southern California. Five seats, Apple CarPlay, heated seats, sunroof, parking assistance, and a 360-degree camera.',
    ogImage: `${BASE}/images/gle-front.jpg`,
  },
  {
    route: '/mercedes-gle-2025',
    title: '2025 Mercedes-Benz GLE 350 4MATIC Rental | The Van Rental',
    description: 'Rent a 2025 Mercedes-Benz GLE 350 4MATIC in Southern California with all-wheel drive, a 360-degree camera, adaptive cruise control, soft-close doors, and heated and ventilated seats.',
    ogImage: `${BASE}/images/gle-2025/front-sunset.jpg`,
  },
  {
    route: '/mercedes-gle-white',
    title: 'White Mercedes-Benz GLE 350 Rental | The Van Rental',
    description: 'Rent a white Mercedes-Benz GLE 350 in Southern California with a white leather interior, panoramic glass roof, ventilated and heated seats, premium audio, and ambient lighting.',
    ogImage: `${BASE}/images/gle-white/exterior.jpg`,
  },
  {
    route: '/hybrid',
    title: 'Toyota Grand Highlander Hybrid Rental in Orange County | The Van Rental',
    description: 'Rent a 7-seat Toyota Highlander Hybrid in Southern California. Perfect for large groups, family road trips, and extended travel. Delivery to LAX, SNA, ONT.',
    ogImage: `${BASE}/images/highlander.jpeg`,
  },
  {
    route: '/sprinter',
    title: 'Mercedes-Benz Sprinter Passenger Van Rental | The Van Rental',
    description: 'Rent a black Mercedes-Benz Sprinter passenger van with seating for 9 in Southern California. Ideal for productions, events, airport transfers, and group travel.',
    ogImage: `${BASE}/images/sprinter-exterior.png`,
  },
  {
    route: '/delivery',
    title: 'Where We Deliver — Airports & Cities | The Van Rental',
    description: 'The Van Rental delivers Mercedes vans, GLC & GLB SUVs, and Highlander Hybrids across Southern California — including LAX, ONT, SNA, and LGB airports, plus 19 cities in LA, Orange County, and the Inland Empire.',
    ogImage: OG_IMAGE,
  },
  {
    route: '/reviews',
    title: 'Turo Guest Reviews | The Van Rental',
    description: 'Read selected five-star Turo guest feedback for The Van Rental, a 5.0 All-Star Host with 579 reviews and 638 trips.',
    ogImage: OG_IMAGE,
  },
  {
    route: '/about',
    title: 'About Us | The Van Rental — Gavrilkoff LLC',
    description: 'The Van Rental by Gavrilkoff LLC. Premium vehicle rentals for film crews, event producers, and business travelers in Southern California.',
    ogImage: OG_IMAGE,
  },
  {
    route: '/contact',
    title: 'Book a Vehicle | The Van Rental',
    description: 'Contact The Van Rental to book a Mercedes van, GLC SUV, or Highlander hybrid in Southern California. Call (323) 610-7634 or email info@thevanrental.com.',
    ogImage: OG_IMAGE,
  },
  {
    route: '/rental-guide',
    title: 'How to Choose a Rental Vehicle in Orange County | The Van Rental',
    description: 'Compare premium SUVs, Sprinter passenger and cargo vans, a hybrid seven-seat SUV, and a pickup truck. Based in Brea with delivery to SNA, LAX, LGB, and ONT.',
    ogImage: `${BASE}/images/gle-2025/front-sunset.jpg`,
    structuredData: {
      '@context': 'https://schema.org', '@type': 'CollectionPage',
      name: 'The Van Rental vehicle and airport delivery guide', url: `${BASE}/rental-guide`,
      about: ['Vehicle rental in Orange County', 'Airport vehicle delivery', 'Mercedes-Benz SUV and Sprinter rental'],
      provider: { '@id': `${BASE}/#business` },
    },
  },
];

const cityRoutes = cities.map((c) => ({
  route: `/van-rental-${c.slug}`,
  title: `Van Rental in ${c.name}, CA | Mercedes Vans, GLC & Highlander | The Van Rental`,
  description: `Rent a Mercedes Cargo Van, Crew Van, GLC SUV, or Highlander Hybrid in ${c.name}. Serving ${c.useCase} near ${c.landmark}. Delivery available near ${c.nearestAirport}.`,
  ogImage: c.heroImage ? `${BASE}${c.heroImage}` : OG_IMAGE,
  canonical: `${BASE}/van-rental-${c.slug}`,
  structuredData: {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `Van Rental in ${c.name}, CA`,
    provider: { '@type': 'AutoRental', '@id': `${BASE}/#business`, name: 'The Van Rental', url: `${BASE}/`, telephone: '+13236107634' },
    areaServed: { '@type': 'City', name: c.name },
    serviceType: 'Vehicle rental and delivery',
    url: `${BASE}/van-rental-${c.slug}`,
  },
}));

const airportRoutes = airports.map((a) => ({
  route: `/airport-${a.slug}`,
  title: `${a.code} Airport Van Rental Delivery | The Van Rental`,
  description: `We deliver Mercedes Cargo Vans, Crew Vans, GLC & GLB SUVs, and Highlander Hybrids directly to ${a.name} (${a.code}). No counters, no shuttles — book on Turo and drive.`,
  ogImage: a.heroImage ? `${BASE}${a.heroImage}` : OG_IMAGE,
  canonical: `${BASE}/airport-${a.slug}`,
  structuredData: {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `${a.code} Airport Van Rental Delivery`,
    provider: { '@type': 'AutoRental', '@id': `${BASE}/#business`, name: 'The Van Rental', url: `${BASE}/`, telephone: '+13236107634' },
    areaServed: { '@type': 'Airport', name: a.name, iataCode: a.code },
    serviceType: 'Airport vehicle rental delivery',
    url: `${BASE}/airport-${a.slug}`,
  },
}));

const allRoutes = [...staticRoutes, ...cityRoutes, ...airportRoutes];

function escape(str) {
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function withBreadcrumb(structuredData, { route, title, canonical }) {
  if (route === '/') return structuredData;

  const currentUrl = canonical || `${BASE}${route}`;
  const breadcrumb = {
    '@type': 'BreadcrumbList',
    '@id': `${currentUrl}#breadcrumb`,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE}/` },
      { '@type': 'ListItem', position: 2, name: title, item: currentUrl },
    ],
  };

  if (!structuredData) {
    return { '@context': 'https://schema.org', '@graph': [breadcrumb] };
  }

  if (Array.isArray(structuredData['@graph'])) {
    return { ...structuredData, '@graph': [...structuredData['@graph'], breadcrumb] };
  }

  const { '@context': context = 'https://schema.org', ...entity } = structuredData;
  return { '@context': context, '@graph': [entity, breadcrumb] };
}

function injectMeta(html, { title, description, canonical, ogImage, route, structuredData }) {
  // Match the homepage offer catalog to the featured vehicle.
  if (route === '/') {
    html = html.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/, (_, json) => {
      const business = JSON.parse(json);
      const offers = business.hasOfferCatalog.itemListElement;
      const cargo = offers.find(o => o.itemOffered.name === 'Mercedes Cargo Van');
      cargo.url = 'https://turo.com/us/en/van-rental/united-states/brea-ca/mercedes-benz/sprinter-cargo/2546625';
      cargo.itemOffered.name = 'Mercedes-Benz Sprinter Cargo';
      cargo.itemOffered.image = BASE + '/images/cargo.jpeg';
      business.hasOfferCatalog.itemListElement = [
        cargo, ...offers.filter(o => o !== cargo && o.itemOffered.vehicleConfiguration !== 'GLB 250')
      ];
      return '<script type="application/ld+json">' + JSON.stringify(business) + '</script>';
    });
  }

  const canonicalHref = canonical || `${BASE}${route}`;
  const safeTitle = escape(title);
  const safeDesc = escape(description);
  const safeCanonical = escape(canonicalHref);
  const safeOgImage = escape(ogImage || OG_IMAGE);

  html = html.replace(/<title>[^<]*<\/title>/, `<title>${safeTitle}</title>`);

  html = html.replace(
    /<meta name="description"[^>]*>/,
    `<meta name="description" content="${safeDesc}" />`
  );

  const metaBlock = [
    `<meta property="og:title" content="${safeTitle}" />`,
    `<meta property="og:description" content="${safeDesc}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="The Van Rental" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="og:url" content="${safeCanonical}" />`,
    `<meta property="og:image" content="${safeOgImage}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${safeTitle}" />`,
    `<meta name="twitter:description" content="${safeDesc}" />`,
    `<meta name="twitter:image" content="${safeOgImage}" />`,
    `<link rel="canonical" href="${safeCanonical}" />`,
  ].join('\n    ');

  html = html.replace('</head>', `    ${metaBlock}\n  </head>`);

  const enrichedStructuredData = withBreadcrumb(structuredData, { route, title, canonical });
  if (enrichedStructuredData) {
    const json = JSON.stringify(enrichedStructuredData).replace(/</g, '\\u003c');
    html = html.replace('</head>', `    <script id="page-structured-data" type="application/ld+json">${json}</script>\n  </head>`);
  }

  return html;
}

const baseHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');

let count = 0;
for (const routeData of allRoutes) {
  const routePath = routeData.route.replace(/^\//, '');
  const dir = routePath ? path.join(distDir, routePath) : distDir;
  fs.mkdirSync(dir, { recursive: true });
  let html = injectMeta(baseHtml, routeData);
  html = html.replace('<div id="root"></div>', `<div id="root">${render(routeData.route)}</div>`);
  fs.writeFileSync(path.join(dir, 'index.html'), html);
  count++;
}

console.log(`Prerendered ${count} route shells with unique meta tags into client-dist/`);

const routeImages = {
  '/': ['/images/gle-front.jpg', '/images/cargo.jpeg', '/images/crew2.jpeg'],
  '/suvs': ['/images/gle-2025/front-sunset.jpg', '/images/gle-white/exterior.jpg', '/images/glcb.jpeg'],
  '/vans': ['/images/cargo.jpeg', '/images/crew2.jpeg', '/images/sprinter-exterior.png'],
  '/trucks': ['/images/silverado.jpeg', '/images/silverado-interior.jpeg'],
  '/hybrid': ['/images/highlander.jpeg'],
  '/mercedes-gle': ['/images/gle-front.jpg', '/images/gle-rear.jpg'],
  '/mercedes-gle-2025': ['/images/gle-2025/front-sunset.jpg', '/images/gle-2025/driver-cabin.jpg'],
  '/mercedes-gle-white': ['/images/gle-white/exterior.jpg', '/images/gle-white/panorama.jpg'],
  '/sprinter': ['/images/sprinter-exterior.png', '/images/sprinter-interior.jpeg'],
  '/rental-guide': ['/images/gle-2025/front-sunset.jpg', '/images/crew2.jpeg'],
};

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${allRoutes
  .map(({ route, ogImage }) => {
    const images = routeImages[route] || (ogImage ? [ogImage.replace(BASE, '')] : []);
    const imageXml = images.map((image) => `\n    <image:image><image:loc>${image.startsWith('http') ? image : `${BASE}${image}`}</image:loc></image:image>`).join('');
    return `  <url><loc>${BASE}${route}</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod><changefreq>${route === '/' ? 'weekly' : 'monthly'}</changefreq>${imageXml}</url>`;
  })
  .join('\n')}\n</urlset>\n`;
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemap);
process.exit(0);
