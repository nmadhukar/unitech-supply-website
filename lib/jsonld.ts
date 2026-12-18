import { SITE } from './site';
import { CATEGORIES, PRODUCTS, productPath, type Product } from './products';
import { FAQS } from './faq';
import type { Guide } from './guides';
import { GLOSSARY, termId } from './glossary';

const base = SITE.url;

export const orgJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${base}/#organization`,
  name: SITE.name,
  alternateName: SITE.shortName,
  slogan: SITE.tagline,
  url: base,
  logo: `${base}/logo.png`,
  image: `${base}/opengraph-image`,
  description: SITE.description,
  email: SITE.emails.info,
  telephone: SITE.phoneE164,
  employee: [{ '@type': 'Person', name: SITE.president.name, jobTitle: SITE.president.title }],
  address: {
    '@type': 'PostalAddress',
    streetAddress: SITE.address.street,
    addressLocality: SITE.address.city,
    addressRegion: SITE.address.region,
    postalCode: SITE.address.postalCode,
    addressCountry: SITE.address.country,
  },
  contactPoint: [
    {
      '@type': 'ContactPoint',
      contactType: 'sales',
      telephone: SITE.phoneE164,
      email: SITE.emails.sales,
      areaServed: 'US',
      availableLanguage: 'English',
    },
    {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      telephone: SITE.phoneE164,
      email: SITE.emails.info,
      areaServed: 'US',
      availableLanguage: 'English',
    },
  ],
  sameAs: [SITE.social.linkedin, SITE.social.youtube],
  knowsAbout: [
    'Cold chain packaging',
    'Pharmaceutical packaging',
    'Ready-to-use sterile vials',
    'Pharmacy supplies',
    'Diagnostic specimen collection kits',
    'Private label medical kitting',
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Unitech Supply product catalog',
    itemListElement: CATEGORIES.map((c) => ({
      '@type': 'OfferCatalog',
      name: c.name,
      url: `${base}/products/${c.slug}`,
      itemListElement: PRODUCTS.filter((p) => p.category === c.slug).map((p) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Product', name: p.name, url: `${base}${productPath(p)}` },
      })),
    })),
  },
};

export const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${base}/#website`,
  url: base,
  name: SITE.name,
  description: SITE.shortDescription,
  publisher: { '@id': `${base}/#organization` },
  inLanguage: 'en-US',
};

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${base}${item.path === '/' ? '/' : item.path}`,
    })),
  };
}

export function productJsonLd(p: Product) {
  const category = CATEGORIES.find((c) => c.slug === p.category);
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${base}${productPath(p)}#product`,
    name: p.name,
    description: p.summary,
    url: `${base}${productPath(p)}`,
    sku: p.codes?.[0],
    mpn: p.codes?.[0],
    category: category?.name,
    brand: { '@type': 'Brand', name: SITE.shortName },
    image: p.images.length ? p.images.map((i) => `${base}${i.src}`) : [`${base}/opengraph-image`],
    additionalProperty: p.specs.map(([name, value]) => ({ '@type': 'PropertyValue', name, value })),
    audience: { '@type': 'BusinessAudience', audienceType: 'Pharmacies, healthcare providers, laboratories and manufacturers' },
  };
}

export function itemListJsonLd(name: string, products: Product[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    itemListElement: products.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: `${base}${productPath(p)}`,
      name: p.name,
    })),
  };
}

export function faqJsonLd(items: { q: string; a: string }[] = FAQS) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

// FAQPage for one product's own questions (product pages).
export function productFaqJsonLd(p: Product) {
  return faqJsonLd(p.faqs);
}

export function articleJsonLd(g: Guide) {
  const url = `${base}/resources/${g.slug}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${url}#article`,
    headline: g.title,
    description: g.description,
    url,
    mainEntityOfPage: url,
    datePublished: g.published,
    dateModified: g.published,
    articleSection: g.topic,
    inLanguage: 'en-US',
    image: `${base}/opengraph-image`,
    author: { '@type': 'Organization', name: SITE.name, url: base },
    publisher: { '@id': `${base}/#organization` },
    about: g.relatedProducts
      .map((slug) => PRODUCTS.find((p) => p.slug === slug))
      .filter((p): p is Product => Boolean(p))
      .map((p) => ({ '@type': 'Product', name: p.name, url: `${base}${productPath(p)}` })),
  };
}

export function glossaryJsonLd() {
  const url = `${base}/resources/glossary`;
  return {
    '@context': 'https://schema.org',
    '@type': 'DefinedTermSet',
    '@id': `${url}#terms`,
    name: 'Glossary of Cold Chain and Pharmaceutical Packaging Terms',
    url,
    publisher: { '@id': `${base}/#organization` },
    hasDefinedTerm: GLOSSARY.map((t) => ({
      '@type': 'DefinedTerm',
      name: t.term,
      description: t.definition,
      url: `${url}#${termId(t.term)}`,
      inDefinedTermSet: `${url}#terms`,
    })),
  };
}
