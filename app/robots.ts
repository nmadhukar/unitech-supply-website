import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';

export const dynamic = 'force-static';

// Preview hosts (NEXT_PUBLIC_ALLOW_INDEXING unset) block all crawlers so they never compete
// with the real domain. Production allows search engines and AI crawlers explicitly.
export default function robots(): MetadataRoute.Robots {
  if (!SITE.indexable) {
    return { rules: [{ userAgent: '*', disallow: '/' }] };
  }
  const ai = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Google-Extended', 'Applebot-Extended', 'CCBot', 'Bingbot'];
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: '/api/' }, ...ai.map((userAgent) => ({ userAgent, allow: '/' }))],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
