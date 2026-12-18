import Link from 'next/link';
import { CategoryArt } from '@/components/art/category-art';
import { Icon } from '@/components/icons';
import { CtaBand, PageHero, SectionHeading } from '@/components/ui';
import { JsonLd } from '@/components/json-ld';
import { breadcrumbJsonLd } from '@/lib/jsonld';
import { pageMetadata } from '@/lib/metadata';
import { SITE } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Custom Kitting & Private Label',
  description:
    'Custom injection kits, vial and seal sets, branded cold chain mailers and private label syringes, pads and collection kits, built to your specification.',
  path: '/custom-kitting',
});

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Custom kitting', path: '/custom-kitting' },
];

const OFFERS = [
  {
    icon: Icon.Kit,
    title: 'Custom kits',
    body: 'Injection kits, vial / stopper / seal sets and collection kits assembled to your component list and delivered shipment-ready.',
    link: { href: '/products/pharmacy-supplies/injection-kits', label: 'Injection kits' },
  },
  {
    icon: Icon.Tag,
    title: 'Private label & OEM',
    body: 'Your brand on insulin syringes, alcohol prep pads, collection kits and inserts, with custom sizes, formats and packaging.',
    link: { href: '/products/pharmacy-supplies', label: 'Pharmacy supplies' },
  },
  {
    icon: Icon.Box,
    title: 'Branded cold chain',
    body: 'ThermPak mailers printed with your logo, plus packout configurations matched to your lanes and seasons.',
    link: { href: '/products/cold-chain/thermpak-insulated-mailers', label: 'ThermPak mailers' },
  },
  {
    icon: Icon.Layers,
    title: 'Labels, barcodes & inserts',
    body: 'Printed tubes, barcode labels, instruction cards and tracking magnets that fit your lab or pharmacy workflow.',
    link: { href: '/products/diagnostic-collection-kits', label: 'Collection kits' },
  },
];

const OPTIONS: [string, string][] = [
  ['Injection kits', 'Components, quantities, sleeve and inserts'],
  ['Vial sets', 'Vial size, stopper type, cap color, nest tray or PP box'],
  ['ThermPak mailers', 'Logo and branding'],
  ['Insulin syringes', 'Needle length, packaging, private label'],
  ['Alcohol prep pads', 'Branding, size, alcohol %, packaging'],
  ['Swab kits', 'Swab length, tube color, label design'],
  ['Oral fluid kits', 'Tube printing, barcode labels, export packaging'],
  ['Urine kits', 'Cup color and volume, branding, labels'],
  ['Dried blood spot kits', 'Branding, printed bags, labeling'],
];

export default function CustomKittingPage() {
  return (
    <>
      <PageHero
        eyebrow="Custom kitting & private label"
        title="Your components. Your brand. Shipment-ready."
        lead="We assemble, label and pack to your specification, so your team stops repacking and your patients receive a kit that looks and works like it was made for them."
        crumbs={crumbs}
        art={<CategoryArt kind="pharmacy" className="w-full rounded-3xl bg-white/95 shadow-lift" />}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/contact?product=Custom%20kit#quote" className="btn-light">
            Start a custom kit <Icon.Arrow className="h-4 w-4" />
          </Link>
        </div>
      </PageHero>

      <section className="section">
        <div className="container-x">
          <SectionHeading
            eyebrow="What we build"
            title="From a single branded sachet to a complete patient kit."
            lead="Every service draws on the same qualified supplier network and documentation as our standard catalog."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {OFFERS.map((o) => {
              const I = o.icon;
              return (
                <div key={o.title} className="card flex gap-5 p-7">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-navy-800 text-white">
                    <I className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="text-lg">{o.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-600">{o.body}</p>
                    <Link href={o.link.href} className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-700 hover:text-navy-900">
                      {o.link.label} <Icon.Arrow className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section bg-ink-50">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeading
            eyebrow="Options by product"
            title="What you can customize."
            lead="These are the options our customers use most. If you need something else, ask; we source to specification."
          />
          <div className="overflow-hidden rounded-2xl border border-ink-200 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="bg-navy-50/70 text-navy-900">
                <tr>
                  <th scope="col" className="px-5 py-3 font-semibold">
                    Product
                  </th>
                  <th scope="col" className="px-5 py-3 font-semibold">
                    Customizable
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink-100">
                {OPTIONS.map(([p, c]) => (
                  <tr key={p}>
                    <th scope="row" className="px-5 py-3.5 font-medium text-ink-800">
                      {p}
                    </th>
                    <td className="px-5 py-3.5 text-ink-600">{c}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Try before you commit"
              title="Samples and pilot batches."
              lead="We understand the need to evaluate before full-scale purchasing. Samples or small-batch orders can be arranged for most product categories, subject to availability and regulatory status."
            />
            <p className="mt-6 text-ink-600">
              Email{' '}
              <a href={`mailto:${SITE.emails.sales}`} className="link">
                {SITE.emails.sales}
              </a>{' '}
              or call{' '}
              <a href={SITE.phoneHref} className="link">
                {SITE.phone}
              </a>{' '}
              to request samples.
            </p>
          </div>
          <CategoryArt kind="diagnostics" className="w-full rounded-3xl border border-ink-200 bg-white shadow-card" />
        </div>
      </section>

      <CtaBand title="Let's design your kit." />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
    </>
  );
}
