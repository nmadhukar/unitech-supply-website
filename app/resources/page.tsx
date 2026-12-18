import Link from 'next/link';
import { CategoryArt } from '@/components/art/category-art';
import type { ArtVariant } from '@/components/art/category-art';
import { Icon } from '@/components/icons';
import { CtaBand, PageHero, SectionHeading } from '@/components/ui';
import { JsonLd } from '@/components/json-ld';
import { GUIDES } from '@/lib/guides';
import { GLOSSARY } from '@/lib/glossary';
import { breadcrumbJsonLd } from '@/lib/jsonld';
import { pageMetadata } from '@/lib/metadata';
import { SITE } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Guides and Resources',
  description:
    'Practical guides for pharmacy, lab and manufacturing buyers: 2–8 °C packouts, ready-to-use sterile vials, injection kits, collection kits and an industry glossary.',
  path: '/resources',
});

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Resources', path: '/resources' },
];

const TOPIC_ART: Record<string, ArtVariant> = {
  'Cold Chain': 'cold-chain',
  'Sterile Packaging': 'vials',
  'Pharmacy Operations': 'pharmacy',
  Diagnostics: 'diagnostics',
};

const itemList = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Unitech Supply Guides',
  itemListElement: GUIDES.map((g, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    url: `${SITE.url}/resources/${g.slug}`,
    name: g.title,
  })),
};

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        eyebrow="Resources"
        title="Guides and Resources for Pharmacy, Lab and Manufacturing Teams"
        lead="Practical, vendor-neutral guidance on shipping refrigerated medicine, buying sterile components, building patient kits and choosing collection kits, written by the Unitech team."
        crumbs={crumbs}
      />

      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="Buyer Guides" title="Make Better Supply Decisions" />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {GUIDES.map((g) => (
              <Link
                key={g.slug}
                href={`/resources/${g.slug}`}
                className="group card flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-lift"
              >
                <div className="relative aspect-[16/9] overflow-hidden border-b border-ink-100 bg-gradient-to-br from-navy-50 via-white to-leaf-50/60">
                  <CategoryArt
                    kind={TOPIC_ART[g.topic] ?? 'cold-chain'}
                    fill
                    className="absolute inset-0 h-full w-full transition duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold text-leaf-700">
                    {g.topic}
                    <span className="flex items-center gap-1.5 font-medium text-ink-500">
                      <Icon.Clock className="h-4 w-4" /> {g.readMinutes} Min Read
                    </span>
                  </p>
                  <h2 className="mt-3 text-balance text-xl leading-snug sm:text-2xl">{g.title}</h2>
                  <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-ink-600">{g.excerpt}</p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-700">
                    Read the Guide <Icon.Arrow className="h-4 w-4 transition group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-sm bg-ink-50">
        <div className="container-x grid gap-6 md:grid-cols-2">
          <Link
            href="/resources/glossary"
            className="group dark-surface relative overflow-hidden rounded-2xl bg-navy-night p-7 shadow-card transition hover:shadow-lift sm:p-9"
          >
            <div className="bg-dots-light pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
            <div className="relative">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-leaf-400/15 text-leaf-300 ring-1 ring-leaf-300/30">
                <Icon.Doc className="h-6 w-6" />
              </span>
              <h2 className="mt-5 text-2xl">Industry Glossary</h2>
              <p className="mt-3 text-white/75">
                Plain-language definitions of {GLOSSARY.length} cold chain, sterile packaging, pharmacy and quality terms.
              </p>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-white">
                Browse the Glossary <Icon.Arrow className="h-4 w-4 transition group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
          <Link href="/faq" className="group card p-7 transition hover:shadow-lift sm:p-9">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-navy-800 text-white">
              <Icon.Sparkle className="h-6 w-6" />
            </span>
            <h2 className="mt-5 text-2xl">Frequently Asked Questions</h2>
            <p className="mt-3 text-ink-600">Answers on ordering, lead times, samples, documentation and compliance.</p>
            <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-700">
              Read the FAQ <Icon.Arrow className="h-4 w-4 transition group-hover:translate-x-1" />
            </span>
          </Link>
        </div>
      </section>

      <CtaBand />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={itemList} />
    </>
  );
}
