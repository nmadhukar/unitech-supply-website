import { CtaBand, PageHero } from '@/components/ui';
import { JsonLd } from '@/components/json-ld';
import { GLOSSARY, GLOSSARY_GROUPS, termId } from '@/lib/glossary';
import { breadcrumbJsonLd, glossaryJsonLd } from '@/lib/jsonld';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: 'Glossary of Cold Chain and Packaging Terms',
  description:
    'Plain-language definitions of cold chain, sterile packaging, pharmacy, diagnostics and quality terms, from 2–8 °C packouts and RTU vials to COAs and ISO 13485.',
  path: '/resources/glossary',
});

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Resources', path: '/resources' },
  { name: 'Glossary', path: '/resources/glossary' },
];

export default function GlossaryPage() {
  return (
    <>
      <PageHero
        eyebrow="Resources"
        title="Glossary of Cold Chain and Pharmaceutical Packaging Terms"
        lead="Clear definitions of the terms used across cold chain shipping, sterile packaging, pharmacy kitting, diagnostics and quality documentation."
        crumbs={crumbs}
      >
        <nav aria-label="Glossary sections" className="mt-8 flex flex-wrap gap-2">
          {GLOSSARY_GROUPS.map((g) => (
            <a
              key={g}
              href={`#${termId(g)}`}
              className="rounded-full border border-white/20 px-4 py-2 text-sm text-white/85 transition hover:border-white/60 hover:text-white"
            >
              {g}
            </a>
          ))}
        </nav>
      </PageHero>

      <div className="section">
        <div className="container-x space-y-16">
          {GLOSSARY_GROUPS.map((group) => (
            <section key={group} id={termId(group)} className="scroll-mt-32">
              <h2 className="text-2xl sm:text-3xl">{group}</h2>
              <dl className="mt-6 grid gap-4 sm:grid-cols-2">
                {GLOSSARY.filter((t) => t.group === group).map((t) => (
                  <div key={t.term} id={termId(t.term)} className="scroll-mt-32 rounded-2xl border border-ink-200 bg-white p-6 shadow-card">
                    <dt className="font-display text-lg font-bold text-navy-950">{t.term}</dt>
                    <dd className="mt-2 leading-relaxed text-ink-600">{t.definition}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
      </div>

      <CtaBand />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={glossaryJsonLd()} />
    </>
  );
}
