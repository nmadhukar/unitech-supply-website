// Company facts. Every fact on the site comes from here or from lib/products.ts.
// Source: the previous unitechsupply.com site (read 2026-12-18). Do not add claims that
// the company has not confirmed (founding year, certifications, client names, hours).

const rawUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://unitechsupply.com';

export const SITE = {
  name: 'Unitech Supply',
  shortName: 'Unitech',
  tagline: 'Reliable Supply. Better Health.',
  url: rawUrl.replace(/\/$/, ''),
  // Search engines and AI crawlers index the site only when this is true. Keep it false on
  // preview hosts (for example untech.atcemr.com) so they never compete with the real domain.
  indexable: process.env.NEXT_PUBLIC_ALLOW_INDEXING === 'true',
  description:
    'Unitech Supply is a Bedford, Massachusetts supplier of cold chain shipping systems, ready-to-use sterile vial sets, pharmacy supplies and diagnostic collection kits for specialty pharmacies, compounding pharmacies, CROs and healthcare providers.',
  shortDescription:
    'Cold chain packaging, sterile vial sets, pharmacy supplies and diagnostic collection kits for pharmacies, CROs and healthcare providers.',
  phone: '800-662-0130',
  phoneHref: 'tel:+18006620130',
  phoneE164: '+1-800-662-0130',
  emails: {
    info: 'info@unitechsupply.com',
    sales: 'sales@unitechsupply.com',
  },
  address: {
    street: '19A Crosby Dr, Suite 225',
    city: 'Bedford',
    region: 'MA',
    regionName: 'Massachusetts',
    postalCode: '01730',
    country: 'US',
  },
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=19A+Crosby+Dr+Suite+225+Bedford+MA+01730',
  president: {
    name: 'Dr. Weike Mo',
    title: 'President',
  },
  social: {
    linkedin: 'https://www.linkedin.com/company/unitech-supplyu/',
    youtube: 'https://www.youtube.com/@UnitechSupply',
  },
  keywords: [
    'pharmaceutical supply',
    'cold chain packaging',
    'insulated shipping mailer',
    'pharmacy cold chain shipping',
    'specialty pharmacy supplies',
    'compounding pharmacy supplies',
    'ready-to-use sterile vials',
    'RTU vial stopper seal sets',
    'injection kits',
    'insulin syringes',
    'alcohol prep pads',
    'diagnostic specimen collection kits',
    'private label medical kits',
    'Bedford Massachusetts medical supplier',
  ],
} as const;

export const ADDRESS_ONE_LINE = `${SITE.address.street}, ${SITE.address.city}, ${SITE.address.region} ${SITE.address.postalCode}`;

export const NAV = [
  { label: 'Products', href: '/products' },
  { label: 'Industries', href: '/industries' },
  { label: 'Custom Kitting', href: '/custom-kitting' },
  { label: 'Quality', href: '/quality' },
  { label: 'Resources', href: '/resources' },
  { label: 'About', href: '/about' },
] as const;
