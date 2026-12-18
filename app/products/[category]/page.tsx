import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { CategoryArt } from '@/components/art/category-art';
import { Icon } from '@/components/icons';
import { CheckList, CtaBand, DataTable, HoldTimeChart, PageHero, ProductCard, SectionHeading } from '@/components/ui';
import { JsonLd } from '@/components/json-ld';
import { CATEGORIES, PACKOUT_GUIDE, getCategory, productsIn, type CategorySlug, type Table } from '@/lib/products';
import { INDUSTRIES } from '@/lib/industries';
import { breadcrumbJsonLd, itemListJsonLd } from '@/lib/jsonld';
import { pageMetadata } from '@/lib/metadata';

export const dynamicParams = false;

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ category: c.slug }));
}

export function generateMetadata({ params }: { params: { category: string } }): Metadata {
  const c = getCategory(params.category);
  if (!c) return {};
  return pageMetadata({ title: c.name, description: c.summary, path: `/products/${c.slug}` });
}

const PACKOUT_TABLE: Table = {
  title: 'Seasonal Packout Guide',
  caption:
    'Hold times are based on Unitech validation data. Results depend on ambient profile, ice-pack conditioning and payload; we can help validate your lanes.',
  columns: ['Shipping Scenario', 'Season', 'Recommended Configuration', 'Temperature Hold'],
  rows: PACKOUT_GUIDE.map((r) => [`${r.scenario} (${r.transit})`, r.season, r.configuration, r.hold]),
};

const VIAL_COMPARE: Table = {
  title: 'Flip-Off Seal Sets vs. Snap-On Cap Sets',
  columns: ['', 'Flip-Off Seal Sets', 'Snap-On Cap Sets'],
  rows: [
    ['Product Code', 'PHA-CAP-FO-SET', 'PHA-CAP-O-SET'],
    ['Closure', 'Flip-off seal', 'Nested plastic snap-on cap'],
    ['Best For', 'Aseptic filling, sterile compounding, biologics', 'Automated aseptic filling and labeling lines'],
    ['Vial Sizes', '2R–50R', '2R–50R'],
    ['Stopper and Seal Sizes', '13 mm, 20 mm', '13 mm, 20 mm'],
    ['Sterilization', 'Vials EO; stoppers and seals gamma', 'Vials EO; stoppers and caps gamma'],
    ['Packaging', 'Nest tray or PP box', 'Nest tray or PP box'],
  ],
};

const KIT_COMPARE: Table = {
  title: 'Collection Kits at a Glance',
  columns: ['Kit', 'Sample', 'What Is Inside', 'Minimum Order'],
  rows: [
    ['Swab', 'Nasal or vaginal swab', 'Flocked swab with breakable shaft, 10 mL transport-medium tube', '500 sets'],
    ['Oral Fluid', 'Saliva', '10 mL funnel tube, 2 mL preservative tube, leak-proof bag', '500 sets'],
    ['Urine', 'Urine', '30 mL cup, transfer-medium tube, pipette, biohazard bag, labels', '500 sets'],
    ['Dried Blood Spot', 'Capillary blood', 'DBS card, 2 lancets, 2 alcohol pads, bandage, specimen bag', '500 sets'],
  ],
};

const PHARMACY_STEPS = [
  { title: 'Configure', body: 'Pick components, or start from our standard 6+6+1+1 injection kit.' },
  { title: 'Pre-Pack', body: 'We assemble vials, instructions and components into one shipment-ready unit.' },
  { title: 'Ship', body: 'Kits drop into your pharmacy workflow, ready for direct-to-patient mailing.' },
];

function CategoryExtras({ slug }: { slug: CategorySlug }) {
  if (slug === 'cold-chain') {
    return (
      <section className="section bg-ink-50">
        <div className="container-x">
          <SectionHeading
            eyebrow="Packout Guide"
            title="Choose the Right Configuration for the Lane and the Season"
            lead="Warm-season shipments need more insulation than cold-season ones. These validated configurations cover express and ground parcel service."
          />
          <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.1fr]">
            <HoldTimeChart />
            <figure className="card overflow-hidden p-6 sm:p-8">
              <figcaption className="text-base font-semibold text-navy-950">ThermPak Dual-Layer vs. Other Mailers</figcaption>
              <p className="mt-1 text-sm text-ink-500">Validation data: product temperature over 55 hours (Unitech in green).</p>
              <Image
                src="/images/charts/thermpak-validation-curve.webp"
                alt="Temperature over time: the Unitech ThermPak dual-layer mailer stays between 2 and 8 °C for up to 55 hours while four other branded mailers rise above 8 °C between about 25 and 37 hours."
                width={859}
                height={400}
                className="mt-5 h-auto w-full"
              />
            </figure>
          </div>
          <div className="mt-10">
            <DataTable table={PACKOUT_TABLE} />
          </div>
        </div>
      </section>
    );
  }
  if (slug === 'pharmaceutical-packaging') {
    return (
      <section className="section bg-ink-50">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <SectionHeading
            eyebrow="Compare"
            title="Two Closure Systems, One Standard of Sterility"
            lead="Both sets use EO-sterilized glass vials with gamma-irradiated chlorobutyl stoppers. Choose the closure that suits your line."
          />
          <DataTable table={VIAL_COMPARE} />
        </div>
      </section>
    );
  }
  if (slug === 'pharmacy-supplies') {
    return (
      <section className="section bg-ink-50">
        <div className="container-x">
          <SectionHeading
            eyebrow="Kitting Workflow"
            title="Three Steps from Component List to Patient's Door"
            lead="Stop assembling the same kit by hand for every prescription. We do it once, to your specification, at scale."
          />
          <ol className="mt-12 grid gap-6 md:grid-cols-3">
            {PHARMACY_STEPS.map((s, i) => (
              <li key={s.title} className="card relative overflow-hidden p-7">
                <span className="absolute right-5 top-3 font-display text-6xl font-extrabold text-navy-50">{i + 1}</span>
                <span className="relative grid h-10 w-10 place-items-center rounded-full bg-leaf-600 font-semibold text-white">{i + 1}</span>
                <h3 className="relative mt-5 text-lg">{s.title}</h3>
                <p className="relative mt-2 text-sm leading-relaxed text-ink-600">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    );
  }
  return (
    <section className="section bg-ink-50">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.5fr]">
        <SectionHeading
          eyebrow="Compare"
          title="Pick the Kit That Fits the Test"
          lead="All kits are single-use, designed for self-collection or professional collection, and can carry your branding and barcodes."
        />
        <DataTable table={KIT_COMPARE} />
      </div>
    </section>
  );
}

export default function CategoryPage({ params }: { params: { category: string } }) {
  const c = getCategory(params.category);
  if (!c) notFound();
  const products = productsIn(c.slug);
  const industries = INDUSTRIES.filter((i) => i.lines.includes(c.slug));
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: c.name, path: `/products/${c.slug}` },
  ];

  return (
    <>
      <PageHero
        eyebrow={c.eyebrow}
        title={c.headline}
        lead={c.summary}
        crumbs={crumbs}
        art={<CategoryArt kind={c.art} className="w-full rounded-3xl bg-white/95 shadow-lift" />}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/contact#quote" className="btn-light">
            Request a Quote <Icon.Arrow className="h-4 w-4" />
          </Link>
          <a href="#products" className="btn-ghost-light">
            See {products.length} Products
          </a>
        </div>
      </PageHero>

      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div className="prose-site max-w-none">
            <div className="not-prose mb-8 rounded-2xl border border-ink-200 bg-ink-50 p-6">
              <p className="text-sm font-semibold text-leaf-700">The Challenge</p>
              <p className="mt-1 font-display text-lg font-bold text-navy-950">{c.challenge.title}</p>
              <p className="mt-2 !mb-0 text-ink-600">{c.challenge.body}</p>
            </div>
            <h2 className="!mt-0">Our Solution</h2>
            {c.intro.map((para) => (
              <p key={para} className="text-lg">
                {para}
              </p>
            ))}
          </div>
          <div className="card self-start p-7">
            <p className="text-base font-semibold text-leaf-700">At a Glance</p>
            <div className="mt-5">
              <CheckList items={c.points} />
            </div>
          </div>
        </div>
      </section>

      <section id="products" className="section-sm">
        <div className="container-x">
          <h2 className="text-2xl sm:text-3xl">Products</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>

      <CategoryExtras slug={c.slug} />

      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="Who Uses It" title={`${c.name} for Every Link in the Chain`} />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((ind) => {
              const I = ind.icon;
              return (
                <Link key={ind.id} href={`/industries#${ind.id}`} className="card group p-6 transition hover:shadow-lift">
                  <I className="h-6 w-6 text-navy-700" />
                  <h3 className="mt-4 text-base">{ind.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-600">{ind.short}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={itemListJsonLd(c.name, products)} />
    </>
  );
}
