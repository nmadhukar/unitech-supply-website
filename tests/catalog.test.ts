import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { CATEGORIES, PRODUCTS, PACKOUT_GUIDE, productPath } from '../lib/products.ts';
import { FAQS } from '../lib/faq.ts';
import { GUIDES } from '../lib/guides.ts';
import { GLOSSARY } from '../lib/glossary.ts';
import { legacyRedirects } from '../lib/legacy-redirects.mjs';
import { buildLlmsTxt, buildLlmsFullTxt } from '../lib/llms.ts';

const STATIC_PAGES = [
  '/',
  '/products',
  '/industries',
  '/custom-kitting',
  '/quality',
  '/about',
  '/faq',
  '/contact',
  '/privacy-policy',
  '/resources',
  '/resources/glossary',
];

test('every product belongs to a known category', () => {
  const slugs = new Set(CATEGORIES.map((c) => c.slug));
  for (const p of PRODUCTS) assert.ok(slugs.has(p.category), `${p.slug} -> ${p.category}`);
});

test('every category has at least one product and a challenge statement', () => {
  for (const c of CATEGORIES) {
    assert.ok(PRODUCTS.some((p) => p.category === c.slug), c.slug);
    assert.ok(c.challenge.title.length > 5 && c.challenge.body.length > 60, `${c.slug} challenge`);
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

test('meta descriptions fit search result snippets (110–170 chars)', () => {
  for (const item of [...CATEGORIES, ...PRODUCTS]) {
    const n = item.summary.length;
    assert.ok(n >= 110 && n <= 170, `${item.slug} summary is ${n} chars`);
  }
});

test('every product has key facts and at least two FAQs', () => {
  for (const p of PRODUCTS) {
    assert.ok(p.keyFacts.length >= 3, `${p.slug} key facts`);
    assert.ok(p.faqs.length >= 2, `${p.slug} has ${p.faqs.length} FAQs`);
    for (const f of p.faqs) {
      assert.ok(f.q.endsWith('?'), `${p.slug}: ${f.q}`);
      assert.ok(f.a.length > 20, `${p.slug}: ${f.q}`);
    }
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
    ...GUIDES.map((g) => `/resources/${g.slug}`),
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

test('guide slugs are unique and never collide with the glossary route', () => {
  const seen = new Set<string>();
  for (const g of GUIDES) {
    assert.ok(!seen.has(g.slug), `duplicate guide ${g.slug}`);
    assert.notEqual(g.slug, 'glossary');
    seen.add(g.slug);
  }
});

test('guide descriptions fit search result snippets (110–170 chars)', () => {
  for (const g of GUIDES) {
    const n = g.description.length;
    assert.ok(n >= 110 && n <= 170, `${g.slug} description is ${n} chars`);
  }
});

test('guide related products exist and every guide has content', () => {
  const slugs = new Set(PRODUCTS.map((p) => p.slug));
  for (const g of GUIDES) {
    assert.ok(g.sections.length >= 3, `${g.slug} sections`);
    assert.ok(g.takeaways.length >= 3, `${g.slug} takeaways`);
    for (const r of g.relatedProducts) assert.ok(slugs.has(r), `${g.slug} relates to missing ${r}`);
    for (const s of g.sections) assert.ok((s.paragraphs?.length ?? 0) + (s.bullets?.length ?? 0) > 0, `${g.slug}: empty ${s.heading}`);
  }
});

test('glossary terms are unique and defined', () => {
  const seen = new Set<string>();
  for (const t of GLOSSARY) {
    const key = t.term.toLowerCase();
    assert.ok(!seen.has(key), `duplicate term ${t.term}`);
    assert.ok(t.definition.length > 20, t.term);
    seen.add(key);
  }
});

test('llms.txt lists every category, product and guide with absolute links', () => {
  const txt = buildLlmsTxt('https://example.com');
  assert.ok(txt.startsWith('# Unitech Supply'));
  for (const c of CATEGORIES) assert.ok(txt.includes(`https://example.com/products/${c.slug}`), c.slug);
  for (const p of PRODUCTS) assert.ok(txt.includes(`https://example.com${productPath(p)}`), p.slug);
  for (const g of GUIDES) assert.ok(txt.includes(`https://example.com/resources/${g.slug}`), g.slug);
  assert.ok(txt.includes('https://example.com/resources/glossary'));
});

test('llms-full.txt carries specs, contact details, FAQs, guides and glossary', () => {
  const txt = buildLlmsFullTxt('https://example.com');
  assert.ok(txt.includes('800-662-0130'));
  assert.ok(txt.includes('PHA-TM-D-12*14'));
  assert.ok(txt.includes('Below 8 °C for up to 55 hours'));
  for (const f of FAQS) assert.ok(txt.includes(f.q), f.q);
  for (const p of PRODUCTS) for (const f of p.faqs) assert.ok(txt.includes(f.q), `${p.slug}: ${f.q}`);
  for (const g of GUIDES) assert.ok(txt.includes(g.title), g.title);
  for (const t of GLOSSARY) assert.ok(txt.includes(t.term), t.term);
});
