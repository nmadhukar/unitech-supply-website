import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { CATEGORIES, PRODUCTS, PACKOUT_GUIDE, productPath } from '../lib/products.ts';
import { FAQS } from '../lib/faq.ts';
import { legacyRedirects } from '../lib/legacy-redirects.mjs';
import { buildLlmsTxt, buildLlmsFullTxt } from '../lib/llms.ts';

const STATIC_PAGES = ['/', '/products', '/industries', '/custom-kitting', '/quality', '/about', '/faq', '/contact', '/privacy-policy'];

test('every product belongs to a known category', () => {
  const slugs = new Set(CATEGORIES.map((c) => c.slug));
  for (const p of PRODUCTS) assert.ok(slugs.has(p.category), `${p.slug} -> ${p.category}`);
});

test('every category has at least one product', () => {
  for (const c of CATEGORIES) {
    assert.ok(PRODUCTS.some((p) => p.category === c.slug), c.slug);
  }
});

test('product slugs are unique', () => {
  const seen = new Set<string>();
  for (const p of PRODUCTS) {
    assert.ok(!seen.has(p.slug), `duplicate slug ${p.slug}`);
    seen.add(p.slug);
  }
});

test('related products all exist and never point at themselves', () => {
  const slugs = new Set(PRODUCTS.map((p) => p.slug));
  for (const p of PRODUCTS) {
    for (const r of p.related) {
      assert.ok(slugs.has(r), `${p.slug} relates to missing ${r}`);
      assert.notEqual(r, p.slug);
    }
  }
});

test('meta descriptions fit search result snippets (110-170 chars)', () => {
  for (const item of [...CATEGORIES, ...PRODUCTS]) {
    const n = item.summary.length;
    assert.ok(n >= 110 && n <= 170, `${item.slug} summary is ${n} chars`);
  }
});

test('product images exist on disk', () => {
  for (const p of PRODUCTS) {
    for (const img of p.images) {
      assert.ok(existsSync(`public${img.src}`), `${p.slug}: missing ${img.src}`);
      assert.ok(img.alt.length > 10, `${p.slug}: alt text too short`);
    }
  }
});

test('every old unitechsupply.com URL redirects to a page that exists', () => {
  const known = new Set([
    ...STATIC_PAGES,
    ...CATEGORIES.map((c) => `/products/${c.slug}`),
    ...PRODUCTS.map(productPath),
  ]);
  for (const [from, to] of legacyRedirects) {
    assert.ok(known.has(to), `${from} -> ${to} is not a page`);
  }
});

test('packout guide hold times match their labels', () => {
  for (const row of PACKOUT_GUIDE) assert.ok(row.hold.endsWith(`${row.hours} h`), row.configuration);
});

test('FAQ answers are written out (no placeholders)', () => {
  assert.ok(FAQS.length >= 8);
  for (const f of FAQS) {
    assert.ok(f.q.endsWith('?'), f.q);
    assert.ok(f.a.length > 60, f.q);
  }
});

test('llms.txt lists every category and product with absolute links', () => {
  const txt = buildLlmsTxt('https://example.com');
  assert.ok(txt.startsWith('# Unitech Supply'));
  for (const c of CATEGORIES) assert.ok(txt.includes(`https://example.com/products/${c.slug}`), c.slug);
  for (const p of PRODUCTS) assert.ok(txt.includes(`https://example.com${productPath(p)}`), p.slug);
});

test('llms-full.txt carries specs and contact details', () => {
  const txt = buildLlmsFullTxt('https://example.com');
  assert.ok(txt.includes('800-662-0130'));
  assert.ok(txt.includes('PHA-TM-D-12*14'));
  assert.ok(txt.includes('Below 8 °C for up to 55 hours'));
  for (const f of FAQS) assert.ok(txt.includes(f.q), f.q);
});
