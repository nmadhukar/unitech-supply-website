'use client';

import { useEffect, useState } from 'react';
import { Icon } from './icons';

const INTERESTS = [
  'Cold chain packaging',
  'Sterile vial packaging',
  'Pharmacy supplies',
  'Diagnostic collection kits',
  'Custom kitting / private label',
  'Documentation (COA, SDS, specs)',
  'Samples or pilot batch',
  'Other',
];

type Status = 'idle' | 'sending' | 'sent' | 'error';

const field =
  'mt-1.5 block w-full rounded-xl border border-ink-300 bg-white px-4 py-3 text-[0.95rem] text-ink-900 shadow-sm transition placeholder:text-ink-400 focus:border-navy-500 focus:outline-none focus:ring-4 focus:ring-navy-100';

export function QuoteForm({ salesEmail }: { salesEmail: string }) {
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');
  const [product, setProduct] = useState('');

  useEffect(() => {
    const p = new URLSearchParams(window.location.search).get('product');
    if (p) setProduct(p.slice(0, 200));
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    setStatus('sending');
    setError('');
    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok) {
        setStatus('sent');
        form.reset();
        return;
      }
      if (json.fallback === 'mailto') {
        // Mail delivery is not configured on the server: hand the request to the visitor's email app.
        const lines = [
          `Name: ${data.name}`,
          `Company: ${data.company}`,
          `Email: ${data.email}`,
          `Phone: ${data.phone || ''}`,
          `Interest: ${data.interest}`,
          `Product: ${data.product || ''}`,
          `Quantity: ${data.quantity || ''}`,
          '',
          data.message,
        ];
        window.location.href = `mailto:${salesEmail}?subject=${encodeURIComponent(`Quote request: ${data.interest}`)}&body=${encodeURIComponent(lines.join('\n'))}`;
        setStatus('idle');
        return;
      }
      setError(json.error || 'Something went wrong. Please email or call us.');
      setStatus('error');
    } catch {
      setError('Network error. Please email or call us.');
      setStatus('error');
    }
  }

  if (status === 'sent') {
    return (
      <div className="flex flex-col items-start gap-4 rounded-2xl border border-leaf-200 bg-leaf-50 p-8" role="status">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-leaf-600 text-white">
          <Icon.Check className="h-6 w-6" />
        </span>
        <h3 className="text-xl">Thank you. Your request is on its way.</h3>
        <p className="text-ink-600">Our team will review it and reply by email. For anything urgent, call 800-662-0130.</p>
        <button type="button" onClick={() => setStatus('idle')} className="link">
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2" noValidate={false}>
      <div>
        <label htmlFor="q-name" className="text-sm font-semibold text-ink-800">
          Full name <span className="text-leaf-700">*</span>
        </label>
        <input id="q-name" name="name" required autoComplete="name" className={field} />
      </div>
      <div>
        <label htmlFor="q-company" className="text-sm font-semibold text-ink-800">
          Company <span className="text-leaf-700">*</span>
        </label>
        <input id="q-company" name="company" required autoComplete="organization" className={field} />
      </div>
      <div>
        <label htmlFor="q-email" className="text-sm font-semibold text-ink-800">
          Work email <span className="text-leaf-700">*</span>
        </label>
        <input id="q-email" name="email" type="email" required autoComplete="email" className={field} />
      </div>
      <div>
        <label htmlFor="q-phone" className="text-sm font-semibold text-ink-800">
          Phone
        </label>
        <input id="q-phone" name="phone" type="tel" autoComplete="tel" className={field} />
      </div>
      <div>
        <label htmlFor="q-interest" className="text-sm font-semibold text-ink-800">
          I&apos;m interested in
        </label>
        <select id="q-interest" name="interest" className={field} defaultValue={INTERESTS[0]}>
          {INTERESTS.map((i) => (
            <option key={i}>{i}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="q-quantity" className="text-sm font-semibold text-ink-800">
          Estimated quantity
        </label>
        <input id="q-quantity" name="quantity" placeholder="e.g. 2,000 units / month" className={field} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="q-product" className="text-sm font-semibold text-ink-800">
          Product or product code
        </label>
        <input
          id="q-product"
          name="product"
          value={product}
          onChange={(e) => setProduct(e.target.value)}
          placeholder="e.g. ThermPak PHA-TM-D-12*14"
          className={field}
        />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="q-message" className="text-sm font-semibold text-ink-800">
          How can we help? <span className="text-leaf-700">*</span>
        </label>
        <textarea
          id="q-message"
          name="message"
          required
          rows={5}
          placeholder="Tell us about your application, specifications, timeline and any customization."
          className={field}
        />
      </div>
      <div className="hidden" aria-hidden="true">
        <label htmlFor="q-website">Website</label>
        <input id="q-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      {status === 'error' && (
        <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800 sm:col-span-2" role="alert">
          {error}
        </p>
      )}
      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-ink-500">
          We use your details only to answer your request. See our{' '}
          <a href="/privacy-policy" className="underline">
            privacy policy
          </a>
          .
        </p>
        <button type="submit" disabled={status === 'sending'} className="btn-primary shrink-0 disabled:opacity-60">
          {status === 'sending' ? 'Sending…' : 'Send request'} <Icon.Arrow className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}
