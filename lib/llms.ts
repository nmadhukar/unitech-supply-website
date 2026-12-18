// Plain-text site summaries for AI assistants and LLM crawlers (https://llmstxt.org).
// /llms.txt is the short index; /llms-full.txt carries the full catalog, specs, FAQs, guides
// and glossary.

import { SITE, ADDRESS_ONE_LINE } from './site.ts';
import { CATEGORIES, PRODUCTS, PACKOUT_GUIDE, LEAD_TIME, productPath, productsIn } from './products.ts';
import { FAQS } from './faq.ts';
import { GUIDES } from './guides.ts';
import { GLOSSARY, GLOSSARY_GROUPS } from './glossary.ts';

const PAGES: [string, string, string][] = [
  ['Products', '/products', 'The full catalog, grouped into four product lines.'],
  ['Industries', '/industries', 'How we support pharmacies, manufacturers, CROs, labs, providers and logistics partners.'],
  ['Custom Kitting and Private Label', '/custom-kitting', 'Custom kits, OEM branding and packaging services.'],
  ['Quality and Compliance', '/quality', 'Sourcing standards, documentation and traceability.'],
  ['About', '/about', 'Mission and a message from our President.'],
  ['FAQ', '/faq', 'Answers on ordering, lead times, documentation and products.'],
  ['Contact and Quotes', '/contact', 'Phone, email, address and the quote request form.'],
];

export function buildLlmsTxt(base: string): string {
  const lines: string[] = [];
  lines.push(`# ${SITE.name}`, '');
  lines.push(`> ${SITE.description}`, '');
  lines.push(
    `${SITE.name} ("${SITE.tagline}") is located at ${ADDRESS_ONE_LINE}, United States. Phone ${SITE.phone}. Email ${SITE.emails.info} (general) or ${SITE.emails.sales} (quotes and orders).`,
    '',
  );
  lines.push('## Product Lines', '');
  for (const c of CATEGORIES) {
    lines.push(`- [${c.name}](${base}/products/${c.slug}): ${c.summary}`);
  }
  lines.push('', '## Products', '');
  for (const p of PRODUCTS) {
    lines.push(`- [${p.name}](${base}${productPath(p)}): ${p.summary}`);
  }
  lines.push('', '## Guides', '');
  for (const g of GUIDES) {
    lines.push(`- [${g.title}](${base}/resources/${g.slug}): ${g.description}`);
  }
  lines.push(`- [Glossary of Cold Chain and Pharmaceutical Packaging Terms](${base}/resources/glossary): Plain-language definitions of ${GLOSSARY.length} industry terms.`);
  lines.push('', '## Company', '');
  for (const [name, path, desc] of PAGES) lines.push(`- [${name}](${base}${path}): ${desc}`);
  lines.push('', '## Optional', '');
  lines.push(`- [Full catalog with specifications, FAQs, guides and glossary](${base}/llms-full.txt)`);
  return lines.join('\n') + '\n';
}

export function buildLlmsFullTxt(base: string): string {
  const out: string[] = [];
  out.push(`# ${SITE.name}: Full Catalog`, '');
  out.push(`> ${SITE.description}`, '');
  out.push('## Contact', '');
  out.push(`- Phone: ${SITE.phone}`);
  out.push(`- General email: ${SITE.emails.info}`);
  out.push(`- Sales and quotes: ${SITE.emails.sales}`);
  out.push(`- Address: ${ADDRESS_ONE_LINE}, United States`);
  out.push(`- Website: ${base}`);
  out.push(`- Lead time: ${LEAD_TIME}`, '');

  for (const c of CATEGORIES) {
    out.push(`## ${c.name}`, '');
    out.push(`URL: ${base}/products/${c.slug}`, '');
    out.push(`The challenge: ${c.challenge.title}. ${c.challenge.body}`, '');
    out.push(...c.intro.flatMap((p) => [p, '']));
    for (const p of productsIn(c.slug)) {
      out.push(`### ${p.name}`, '');
      out.push(`URL: ${base}${productPath(p)}`);
      if (p.codes?.length) out.push(`Product codes: ${p.codes.join(', ')}`);
      out.push('', p.tagline, '');
      out.push('Key facts:');
      for (const [k, v] of p.keyFacts) out.push(`- ${k}: ${v}`);
      out.push('');
      out.push(...p.overview.flatMap((para) => [para, '']));
      out.push('Key features:');
      for (const h of p.highlights) out.push(`- ${h.title}: ${h.body}`);
      out.push('', 'Specifications:');
      for (const [k, v] of p.specs) out.push(`- ${k}: ${v}`);
      for (const t of p.tables ?? []) {
        out.push('', `${t.title}:`);
        out.push(`| ${t.columns.join(' | ')} |`);
        out.push(`| ${t.columns.map(() => '---').join(' | ')} |`);
        for (const r of t.rows) out.push(`| ${r.join(' | ')} |`);
        if (t.caption) out.push(t.caption);
      }
      if (p.steps?.length) {
        out.push('', 'Steps:');
        p.steps.forEach((s, i) => out.push(`${i + 1}. ${s.title}: ${s.body}`));
      }
      out.push('', `Applications: ${p.applications.join('; ')}.`);
      if (p.ordering.moq) out.push(`Minimum order: ${p.ordering.moq}.`);
      out.push(`Customization: ${p.ordering.customization.join('; ')}.`);
      if (p.note) out.push(`Note: ${p.note}`);
      if (p.faqs.length) {
        out.push('', `Questions about ${p.name}:`);
        for (const f of p.faqs) out.push(`- Q: ${f.q}`, `  A: ${f.a}`);
      }
      out.push('');
    }
    if (c.slug === 'cold-chain') {
      out.push('### Seasonal Packout Guide', '');
      out.push('| Shipping Scenario | Transit | Season | Configuration | Temperature Hold |');
      out.push('| --- | --- | --- | --- | --- |');
      for (const r of PACKOUT_GUIDE) {
        out.push(`| ${r.scenario} | ${r.transit} | ${r.season} | ${r.configuration} | ${r.hold} |`);
      }
      out.push('');
    }
  }

  out.push('## Frequently Asked Questions', '');
  for (const f of FAQS) out.push(`### ${f.q}`, '', f.a, '');

  out.push('## Guides', '');
  for (const g of GUIDES) {
    out.push(`### ${g.title}`, '');
    out.push(`URL: ${base}/resources/${g.slug}`);
    out.push(`Published: ${g.published}`, '');
    out.push(g.description, '');
    out.push('Key takeaways:');
    for (const t of g.takeaways) out.push(`- ${t}`);
    out.push('');
    for (const s of g.sections) {
      out.push(`#### ${s.heading}`, '');
      for (const para of s.paragraphs ?? []) out.push(para, '');
      if (s.bullets?.length) {
        for (const b of s.bullets) out.push(`- ${b}`);
        out.push('');
      }
    }
  }

  out.push('## Glossary', '');
  out.push(`URL: ${base}/resources/glossary`, '');
  for (const group of GLOSSARY_GROUPS) {
    out.push(`### ${group}`, '');
    for (const t of GLOSSARY.filter((x) => x.group === group)) out.push(`- ${t.term}: ${t.definition}`);
    out.push('');
  }
  return out.join('\n');
}
