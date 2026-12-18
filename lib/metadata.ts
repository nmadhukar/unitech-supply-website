import type { Metadata } from 'next';
import { SITE } from './site';

const OG_IMAGE = {
  url: '/opengraph-image',
  width: 1200,
  height: 630,
  alt: 'Unitech Supply: cold chain packaging, sterile vial sets, pharmacy supplies and collection kits',
};

// One place to build page metadata: title, description, canonical URL, Open Graph and
// Twitter tags. Keep titles under ~60 characters including the " | Unitech Supply" suffix,
// and descriptions between 120 and 160 characters.
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  keywords,
}: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
  keywords?: string[];
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale: 'en_US',
      siteName: SITE.name,
      url: path,
      title: fullTitle,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
}
