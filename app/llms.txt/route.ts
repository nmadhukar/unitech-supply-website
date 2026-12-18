import { buildLlmsTxt } from '@/lib/llms';
import { SITE } from '@/lib/site';

export const dynamic = 'force-static';

export function GET() {
  return new Response(buildLlmsTxt(SITE.url), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  });
}
