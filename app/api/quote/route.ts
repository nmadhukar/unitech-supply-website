import { NextResponse } from 'next/server';
import { sendQuoteEmail, type QuotePayload } from '@/lib/mailer';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// Small in-memory rate limit: 5 requests per IP per 10 minutes.
const hits = new Map<string, number[]>();
function limited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const str = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export async function POST(req: Request) {
  const ip = (req.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || 'unknown';
  if (limited(ip)) return NextResponse.json({ ok: false, error: 'Too many requests. Please email us instead.' }, { status: 429 });

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request.' }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field.
  if (str(body.website, 200)) return NextResponse.json({ ok: true });

  const q: QuotePayload = {
    name: str(body.name, 120),
    company: str(body.company, 160),
    email: str(body.email, 200),
    phone: str(body.phone, 40),
    interest: str(body.interest, 120) || 'General inquiry',
    product: str(body.product, 200),
    quantity: str(body.quantity, 120),
    message: str(body.message, 5000),
  };
  if (!q.name || !q.company || !q.message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(q.email)) {
    return NextResponse.json({ ok: false, error: 'Please fill in your name, company, a valid email and a message.' }, { status: 400 });
  }

  const result = await sendQuoteEmail(q);
  if (result.ok) return NextResponse.json({ ok: true });
  return NextResponse.json({ ok: false, fallback: 'mailto' }, { status: 503 });
}
