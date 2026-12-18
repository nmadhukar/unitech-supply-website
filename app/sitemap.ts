import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';
import { CATEGORIES, PRODUCTS, productPath } from '@/lib/products';
import { GUIDES } from '@/lib/guides';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const page = (path: string, priority: number, changeFrequency: 'weekly' | 'monthly' | 'yearly' = 'monthly') => ({
    url: `${SITE.url}${path === '/' ? '/' : path}`,
    lastModified: now,
    changeFrequency,
    priority,
  });
  return [
    page('/', 1, 'weekly'),
    page('/products', 0.9, 'weekly'),
    ...CATEGORIES.map((c) => page(`/products/${c.slug}`, 0.9)),
    ...PRODUCTS.map((p) => page(productPath(p), 0.8)),
    page('/industries', 0.7),
    page('/custom-kitting', 0.7),
    page('/quality', 0.7),
    page('/resources', 0.7, 'weekly'),
    ...GUIDES.map((g) => page(`/resources/${g.slug}`, 0.7)),
    page('/resources/glossary', 0.6),
    page('/about', 0.6),
    page('/faq', 0.6),
    page('/contact', 0.7),
    page('/privacy-policy', 0.2, 'yearly'),
  ];
}
