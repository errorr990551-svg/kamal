import { SITE_URL, BUSINESS, IMG, MARKET_CITIES } from './site';
import { PRODUCTS, getProduct } from './products';
import { GENERAL_FAQS, DEALER_FAQS, CONTRACT_FAQS, HUB_FAQS, WHOLESALE_FAQS, HAMPER_FAQS, productFaqs, cityFaqs } from './faqs';
import { CITIES, CITY_HUB_PATH, getCity } from './cities';
import { CHURA, CHURA_CITIES, CHURA_HUB_PATH, CHURA_HUB_FAQS, getChuraCity, churaCityFaqs } from './friedChura';
import { CHANACHUR_PATH, CHANACHUR_FAQS, JHAL } from './chanachur';
import { MITHA, MITHA_CITIES, MITHA_CITY_BASE, getMithaCity, mithaCityFaqs } from './mithaChanachur';

const PAGES = {
  '/': {
    title: 'Namkeen Manufacturer in West Bengal | Kamal Brand, Raniganj',
    description:
      'Namkeen manufacturer in West Bengal. Buy chanachur, bhujia, sev and gathiya wholesale direct from our Raniganj factory. Call for bulk prices or a dealership.',
    name: 'Home',
    changefreq: 'weekly',
    priority: '1.0',
    faqs: GENERAL_FAQS,
  },
  '/products': {
    title: 'Namkeen Products – Chanachur, Bhujia, Sev, Gathiya | Kamal Brand',
    description:
      'Order all 10 Kamal Brand namkeen in bulk: Jhal & Mitha Chanachur, Bhujia, Sev, Gathiya, Chana Dal, Chura, Badam & Matar. See pack sizes, get wholesale prices.',
    name: 'Our Products',
    changefreq: 'weekly',
    priority: '0.9',
  },
  '/namkeen-wholesale': {
    title: 'Namkeen Wholesale Supplier in West Bengal | Kamal Brand',
    description:
      'Buy namkeen wholesale direct from the manufacturer in Raniganj. Chanachur, bhujia, sev, gathiya & more in bulk for shops and distributors. Get the rate list.',
    name: 'Wholesale & Bulk Orders',
    changefreq: 'monthly',
    priority: '0.9',
    faqs: WHOLESALE_FAQS,
  },
  '/dealership': {
    title: 'Namkeen Distributor & Dealership in West Bengal | Kamal Brand',
    description:
      'Apply for a Kamal Brand namkeen distributorship in West Bengal, from Asansol and Durgapur to Kolkata and Siliguri. Fast-moving chanachur, bhujia and sev.',
    name: 'Apply For Dealership',
    changefreq: 'monthly',
    priority: '0.9',
    faqs: DEALER_FAQS,
  },
  [CITY_HUB_PATH]: {
    title: 'Mixture Manufacturer & Distributor in West Bengal | Kamal Brand',
    description: `Kamal Brand chanachur mixture, made in Raniganj and supplied to ${CITIES.length} West Bengal cities. Find your city for products, routes and distributorship details.`,
    name: 'Mixture Supply in West Bengal',
    changefreq: 'monthly',
    priority: '0.9',
    faqs: HUB_FAQS,
  },
  [CHURA_HUB_PATH]: {
    title: 'Fried Chura Manufacturer in West Bengal | Kamal Brand',
    description:
      'Fried chura (chire bhaja) manufacturer in Raniganj, West Bengal. Buy sealed 200 g packs wholesale, direct from the factory, in 27 cities. Get the bulk price.',
    name: 'Fried Chura Manufacturer',
    changefreq: 'monthly',
    priority: '0.9',
    faqs: CHURA_HUB_FAQS,
  },
  [CHANACHUR_PATH]: {
    title: 'Chanachur Manufacturer in West Bengal | Kamal Brand',
    description:
      'Chanachur manufacturer in Raniganj, West Bengal. Buy Jhal and Mitha Chanachur wholesale in 400 g and 200 g packs, direct from the factory. Get the bulk price.',
    name: 'Chanachur Manufacturer',
    changefreq: 'monthly',
    priority: '0.9',
    faqs: CHANACHUR_FAQS,
  },
  '/hampers': {
    title: 'Namkeen Gift Hampers for Diwali & Corporate Gifting',
    description:
      'Namkeen gift hampers and Diwali namkeen boxes for families, employees and clients. Pick a ready hamper or build your own, in bulk. Get a quote from Kamal Brand.',
    name: 'Hampers',
    changefreq: 'monthly',
    priority: '0.8',
    faqs: HAMPER_FAQS,
  },
  '/contract': {
    title: 'Namkeen Contract Manufacturing & Private Label | Kamal Brand',
    description:
      'Private label and third-party namkeen manufacturing in West Bengal: bhujia, sev, gathiya, chanachur and more, made to your recipe, pack size and timeline.',
    name: 'Contract Manufacturing',
    changefreq: 'monthly',
    priority: '0.8',
    faqs: CONTRACT_FAQS,
  },
  '/about': {
    title: 'About Kamal Brand – Namkeen Manufacturer in Raniganj, West Bengal',
    description:
      'Kamal Brand is a namkeen manufacturer in Raniganj, Paschim Bardhaman: traditional recipes, premium besan and spices, hygienic processing and sealed packs.',
    name: 'About Us',
    changefreq: 'monthly',
    priority: '0.7',
  },
  '/contact': {
    title: 'Contact Kamal Brand Namkeen – Raniganj | Call +91 99322 59719',
    description:
      'Contact Kamal Brand for bulk namkeen orders, dealership, gift hampers and contract manufacturing. Call +91 99322 59719 or email kamalsbrand@gmail.com.',
    name: 'Contact',
    changefreq: 'monthly',
    priority: '0.7',
  },
};

export const STATIC_PATHS = Object.keys(PAGES);
export const ALL_PATHS = [...STATIC_PATHS, ...PRODUCTS.map((p) => p.path), ...CITIES.map((c) => c.path), ...CHURA_CITIES.map((c) => c.path), ...MITHA_CITIES.map((c) => c.path)];

export function normalizePath(pathname = '/') {
  let p = pathname.split('?')[0].split('#')[0].toLowerCase();
  p = '/' + p.replace(/^\/+|\/+$/g, '');
  return p;
}

// Returns { key, product } describing what a path should render.
export function resolveRoute(pathname) {
  const path = normalizePath(pathname);
  if (PAGES[path]) return { key: path, path };
  const m = path.match(/^\/products\/([a-z0-9-]+)$/);
  if (m && getProduct(m[1])) return { key: '/products/:slug', path, product: getProduct(m[1]) };
  const c = path.startsWith(CITY_HUB_PATH + '/') && getCity(path.slice(CITY_HUB_PATH.length + 1));
  if (c) return { key: '/city/:slug', path, city: c };
  const fc = path.startsWith(CHURA_HUB_PATH + '/') && getChuraCity(path.slice(CHURA_HUB_PATH.length + 1));
  if (fc) return { key: '/fried-chura/:slug', path, churaCity: fc };
  const mc = path.startsWith(MITHA_CITY_BASE + '/') && getMithaCity(path.slice(MITHA_CITY_BASE.length + 1));
  if (mc) return { key: '/mitha-chanachur/:slug', path, mithaCity: mc };
  return { key: '404', path };
}

const abs = (p) => (p.startsWith('http') ? p : SITE_URL + encodeURI(p));

const organization = {
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: BUSINESS.name,
  alternateName: BUSINESS.legalAlt,
  url: `${SITE_URL}/`,
  logo: abs(IMG.logo),
  email: BUSINESS.email,
  telephone: BUSINESS.phones[0].tel,
  address: {
    '@type': 'PostalAddress',
    addressLocality: BUSINESS.address.locality,
    addressRegion: BUSINESS.address.region,
    addressCountry: BUSINESS.address.country,
  },
  areaServed: [
    { '@type': 'State', name: 'West Bengal' },
    ...MARKET_CITIES.map((name) => ({ '@type': 'City', name, containedInPlace: { '@type': 'State', name: 'West Bengal' } })),
  ],
  contactPoint: BUSINESS.phones.map((ph) => ({
    '@type': 'ContactPoint',
    telephone: ph.tel,
    contactType: 'sales',
    areaServed: 'IN',
    availableLanguage: BUSINESS.languages,
  })),
};

const website = {
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: BUSINESS.name,
  publisher: { '@id': `${SITE_URL}/#organization` },
  inLanguage: 'en-IN',
};

const breadcrumbs = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: SITE_URL + (it.path === '/' ? '/' : it.path),
  })),
});

const faqPage = (faqs) => ({
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
});

export function getBreadcrumbs(route) {
  if (route.key === '/' || route.key === '404') return [];
  if (route.product) {
    return [
      { name: 'Home', path: '/' },
      { name: 'Our Products', path: '/products' },
      { name: route.product.name, path: route.product.path },
    ];
  }
  if (route.city) {
    return [
      { name: 'Home', path: '/' },
      { name: PAGES[CITY_HUB_PATH].name, path: CITY_HUB_PATH },
      { name: route.city.name, path: route.city.path },
    ];
  }
  if (route.churaCity) {
    return [
      { name: 'Home', path: '/' },
      { name: PAGES[CHURA_HUB_PATH].name, path: CHURA_HUB_PATH },
      { name: route.churaCity.name, path: route.churaCity.path },
    ];
  }
  if (route.mithaCity) {
    return [
      { name: 'Home', path: '/' },
      { name: PAGES[CHANACHUR_PATH].name, path: CHANACHUR_PATH },
      { name: `Mitha Chanachur in ${route.mithaCity.name}`, path: route.mithaCity.path },
    ];
  }
  return [
    { name: 'Home', path: '/' },
    { name: PAGES[route.key].name, path: route.key },
  ];
}

export function getSeo(pathname) {
  const route = resolveRoute(pathname);
  const graph = [organization, website];
  let meta;

  if (route.key === '404') {
    return {
      route,
      title: 'Page Not Found | Kamal Brand Namkeen',
      description: 'The page you are looking for does not exist. Browse Kamal Brand namkeen products or contact us.',
      canonical: null,
      robots: 'noindex, follow',
      image: abs(IMG.og),
      jsonLd: null,
    };
  }

  if (route.product) {
    const p = route.product;
    meta = {
      title: `${p.name} Wholesale – ${p.sizesText} Packs | Kamal Brand`,
      description: `Buy ${p.name} wholesale, direct from the manufacturer in Raniganj, West Bengal. ${p.taste}, ${p.sizesText} packs. Ask for the bulk price.`,
      image: abs(p.gallery[0].src),
    };
  } else if (route.city) {
    const c = route.city;
    const where = c.km === 0 ? 'made at our factory here' : `from Raniganj (${c.km} km)`;
    meta = {
      title: `Mixture Manufacturer in ${c.name} | Distributor & Dealership`,
      description: `Buy chanachur mixture, bhujia & sev wholesale in ${c.name}, ${where}. Kamal Brand bulk prices and ${c.name} dealership.`,
      image: abs(IMG.og),
    };
  } else if (route.churaCity) {
    const c = route.churaCity;
    const where = c.km === 0 ? 'made at our factory here' : c.km ? `from Raniganj (${c.km} km)` : 'from our Raniganj factory';
    meta = {
      title: `Fried Chura Manufacturer in ${c.name} | Kamal Brand`,
      description: `Fried chura (chire bhaja) manufacturer supplying ${c.name}, ${where}. Sealed 200 g packs for shops and distributors. Get the wholesale price.`,
      image: abs(CHURA.gallery[0].src),
    };
  } else if (route.mithaCity) {
    const c = route.mithaCity;
    const where = c.km === 0 ? 'made at our factory here' : `from Raniganj (${c.km} km)`;
    meta = {
      title: `Mitha Chanachur Manufacturer in ${c.name} | Kamal Brand`,
      description: `Mitha (sweet) chanachur manufacturer supplying ${c.name}, ${where}. 400 g & 200 g packs for shops and distributors. Get the wholesale price.`,
      image: abs(MITHA.gallery[0].src),
    };
  } else {
    const pageImage = route.key === CHURA_HUB_PATH ? CHURA.gallery[0].src : route.key === CHANACHUR_PATH ? JHAL.gallery[0].src : IMG.og;
    meta = { ...PAGES[route.key], image: abs(pageImage) };
  }

  const crumbs = getBreadcrumbs(route);
  if (crumbs.length) graph.push(breadcrumbs(crumbs));

  const faqs = route.product
    ? productFaqs(route.product)
    : route.city
      ? cityFaqs(route.city)
      : route.churaCity
        ? churaCityFaqs(route.churaCity)
        : route.mithaCity
          ? mithaCityFaqs(route.mithaCity)
          : PAGES[route.key].faqs;
  if (faqs) graph.push(faqPage(faqs));

  if (route.key === '/products') {
    graph.push({
      '@type': 'ItemList',
      name: 'Kamal Brand Namkeen Products',
      itemListElement: PRODUCTS.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: SITE_URL + p.path,
        name: p.name,
      })),
    });
  }

  if (route.city) {
    const c = route.city;
    graph.push({
      '@type': 'Service',
      name: `Mixture manufacturing and wholesale supply in ${c.name}`,
      serviceType: 'Namkeen mixture manufacturer, distributorship and dealership',
      provider: { '@id': `${SITE_URL}/#organization` },
      areaServed: {
        '@type': 'City',
        name: c.name,
        ...(c.alt.length ? { alternateName: c.alt } : {}),
        containedInPlace: { '@type': 'AdministrativeArea', name: `${c.district} district, West Bengal` },
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Kamal Brand mixture and namkeen',
        itemListElement: PRODUCTS.map((p) => ({ '@type': 'Product', name: `Kamal Brand ${p.name}`, url: SITE_URL + p.path, image: abs(p.gallery[0].src) })),
      },
    });
  }

  if (route.churaCity) {
    const c = route.churaCity;
    graph.push({
      '@type': 'Service',
      name: `Fried chura manufacturing and wholesale supply in ${c.name}`,
      serviceType: 'Fried chura (chire bhaja) manufacturer and wholesale supplier',
      provider: { '@id': `${SITE_URL}/#organization` },
      areaServed: {
        '@type': 'City',
        name: c.name,
        ...(c.alt.length ? { alternateName: c.alt } : {}),
        containedInPlace: { '@type': 'AdministrativeArea', name: `${c.district} district, West Bengal` },
      },
      offers: { '@type': 'Offer', itemOffered: { '@type': 'Product', name: 'Kamal Brand Fried Chura 200 g', url: SITE_URL + CHURA.path, image: abs(CHURA.gallery[0].src) } },
    });
  }

  if (route.mithaCity) {
    const c = route.mithaCity;
    graph.push({
      '@type': 'Service',
      name: `Mitha Chanachur manufacturing and wholesale supply in ${c.name}`,
      serviceType: 'Mitha (sweet) chanachur manufacturer and wholesale supplier',
      provider: { '@id': `${SITE_URL}/#organization` },
      areaServed: {
        '@type': 'City',
        name: c.name,
        ...(c.alt.length ? { alternateName: c.alt } : {}),
        containedInPlace: { '@type': 'AdministrativeArea', name: `${c.district} district, West Bengal` },
      },
      offers: { '@type': 'Offer', itemOffered: { '@type': 'Product', name: 'Kamal Brand Mitha Chanachur', url: SITE_URL + MITHA.path, image: abs(MITHA.gallery[0].src) } },
    });
  }

  if (route.key === CHURA_HUB_PATH) {
    graph.push({
      '@type': 'ItemList',
      name: 'Kamal Brand fried chura supply by city',
      itemListElement: CHURA_CITIES.map((c, i) => ({ '@type': 'ListItem', position: i + 1, url: SITE_URL + c.path, name: `Fried Chura Manufacturer in ${c.name}` })),
    });
  }

  if (route.key === CITY_HUB_PATH) {
    graph.push({
      '@type': 'ItemList',
      name: 'Kamal Brand mixture supply by city',
      itemListElement: CITIES.map((c, i) => ({ '@type': 'ListItem', position: i + 1, url: SITE_URL + c.path, name: `Mixture Manufacturer in ${c.name}` })),
    });
  }

  const canonical = SITE_URL + (route.path === '/' ? '/' : route.path);
  graph.push({
    '@type': 'WebPage',
    '@id': `${canonical}#webpage`,
    url: canonical,
    name: meta.title,
    description: meta.description,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#organization` },
    primaryImageOfPage: meta.image,
    inLanguage: 'en-IN',
  });

  return {
    route,
    title: meta.title,
    description: meta.description,
    canonical,
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    image: meta.image,
    jsonLd: { '@context': 'https://schema.org', '@graph': graph },
  };
}

export function sitemapEntries() {
  const entries = STATIC_PATHS.map((p) => ({
    loc: SITE_URL + (p === '/' ? '/' : p),
    changefreq: PAGES[p].changefreq,
    priority: PAGES[p].priority,
    images: p === '/' ? [abs(IMG.banner(1983))] : [],
  }));
  PRODUCTS.forEach((p) =>
    entries.push({
      loc: SITE_URL + p.path,
      changefreq: 'monthly',
      priority: '0.8',
      images: p.gallery.map((g) => abs(g.src)),
    }),
  );
  CITIES.forEach((c) =>
    entries.push({
      loc: SITE_URL + c.path,
      changefreq: 'monthly',
      priority: '0.8',
      images: [],
    }),
  );
  CHURA_CITIES.forEach((c) =>
    entries.push({
      loc: SITE_URL + c.path,
      changefreq: 'monthly',
      priority: '0.8',
      images: [],
    }),
  );
  MITHA_CITIES.forEach((c) =>
    entries.push({
      loc: SITE_URL + c.path,
      changefreq: 'monthly',
      priority: '0.8',
      images: [],
    }),
  );
  return entries;
}
