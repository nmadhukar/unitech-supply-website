import Link from 'next/link';
import { HeroArt } from '@/components/art/hero-art';
import { CategoryArt } from '@/components/art/category-art';
import { Icon } from '@/components/icons';
import { CheckList, CtaBand, HoldTimeChart, SectionHeading } from '@/components/ui';
import { CATEGORIES, productPath, productsIn } from '@/lib/products';
import { FAQS } from '@/lib/faq';
import { GUIDES } from '@/lib/guides';
import { INDUSTRIES } from '@/lib/industries';
import { SITE } from '@/lib/site';

const PROOF = [
  { value: '55 h', label: 'Below 8 °C in a single dual-layer ThermPak mailer' },
  { value: 'Up to 80%', label: 'Less storage space than conventional foam packaging' },
  { value: '2R–50R', label: 'Ready-to-use sterile vial sizes with matched closures' },
  { value: '3–5 Days', label: 'Typical dispatch for in-stock orders' },
];

const CATEGORY_ICON = {
  'cold-chain': Icon.Snow,
  'pharmaceutical-packaging': Icon.Vial,
  'pharmacy-supplies': Icon.Syringe,
  'diagnostic-collection-kits': Icon.Flask,
} as const;

const PILLARS = [
  {
    icon: Icon.Shield,
    title: 'Documented Quality',
    body: 'Every product comes from FDA-registered, GMP-compliant and ISO-certified manufacturers, with COAs, SDSs and specifications on file.',
  },
  {
    icon: Icon.Snow,
    title: 'Cold Chain Expertise',
    body: 'We design packouts for real shipping lanes and seasons and support validation, so medication arrives in range.',
  },
  {
    icon: Icon.Globe,
    title: 'Resilient Sourcing',
    body: 'A qualified global supplier network keeps products available, lead times short and compliance consistent.',
  },
  {
    icon: Icon.Tag,
    title: 'Built to Your Specification',
    body: 'Custom kits, private label and branded packaging, from a single sachet to a complete patient kit.',
  },
];

const STEPS = [
  { title: 'Share Your Requirements', body: 'Tell us the products, volumes, shipping lanes and branding you need.' },
  { title: 'We Source and Qualify', body: 'We match each item to a qualified manufacturer and confirm specifications and documents.' },
  { title: 'We Kit, Label and Pack', body: 'Components are assembled, branded and packed to your specification, ready for your workflow.' },
  { title: 'We Ship and Support', body: 'Orders ship on schedule, and our team stays available for technical and regulatory questions.' },
];

const HOME_FAQ = FAQS.filter((f) =>
  [
    'What does Unitech Supply do?',
    'What is your typical lead time?',
    'Do you offer custom packaging, kitting or private label?',
    'Do you provide documentation such as COAs, SDSs and DMFs?',
  ].includes(f.q),
);

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="dark-surface relative overflow-hidden bg-navy-night">
        <div className="bg-grid-light mask-fade-b pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="pointer-events-none absolute -left-40 top-20 h-[28rem] w-[28rem] rounded-full bg-leaf-400/10 blur-3xl" aria-hidden="true" />
        <div className="container-x relative grid items-center gap-10 pb-14 pt-12 sm:pt-16 lg:grid-cols-[1.05fr_1fr] lg:gap-12 lg:pb-24 lg:pt-20">
          <div className="animate-fade-up">
            <p className="eyebrow-light">Pharmaceutical and Healthcare Supply</p>
            <h1 className="mt-5 text-balance text-[2.35rem] leading-[1.06] sm:text-5xl lg:text-[3.6rem]">
              Supplies That Keep Medicine <span className="text-leaf-300">Cold, Sterile and Ready to Ship</span>
            </h1>
            <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-white/75 sm:text-xl">
              Unitech Supply provides validated cold chain packaging, ready-to-use sterile vial sets, pharmacy kits and diagnostic
              collection kits to pharmacies, CROs, laboratories and manufacturers, with full documentation on every order.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/products" className="btn-light">
                Explore Products <Icon.Arrow className="h-4 w-4" />
              </Link>
              <Link href="/contact#quote" className="btn-ghost-light">
                Request a Quote
              </Link>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/70">
              {['FDA-registered sources', 'GMP-compliant manufacturing', 'ISO-certified facilities'].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <Icon.Check className="h-4 w-4 text-leaf-300" /> {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative mx-auto w-full max-w-[34rem]">
            <HeroArt className="h-auto w-full" />
          </div>
        </div>

        {/* proof strip */}
        <div className="relative border-t border-white/10 bg-navy-950/40 backdrop-blur">
          <dl className="container-x grid grid-cols-2 gap-x-6 gap-y-8 py-9 lg:grid-cols-4">
            {PROOF.map((s) => (
              <div key={s.value} className="border-white/10 lg:border-l lg:pl-8 lg:first:border-l-0 lg:first:pl-0">
                <dt className="font-display text-2xl font-bold text-white sm:text-[2rem]">{s.value}</dt>
                <dd className="mt-1.5 text-sm leading-snug text-white/65">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Challenges we solve */}
      <section className="section">
        <div className="container-x">
          <SectionHeading
            align="center"
            eyebrow="Challenges We Solve"
            title="Fewer Excursions, Faster Fulfillment and Cleaner Samples"
            lead="Each product line answers a problem our customers face every day."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORIES.map((c) => {
              const I = CATEGORY_ICON[c.slug];
              return (
                <Link
                  key={c.slug}
                  href={`/products/${c.slug}`}
                  className="card group flex flex-col p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lift"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-navy-50 text-navy-700 ring-1 ring-navy-100">
                    <I className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 text-lg">{c.challenge.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-600">{c.challenge.body}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-700">
                    {c.name} <Icon.Arrow className="h-4 w-4 transition group-hover:translate-x-1" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Product lines */}
      <section className="section bg-soft-sky">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Products and Solutions"
              title="Our Product Lines"
              lead="From the vial to the patient's door, we supply the components that move medicine and samples safely."
            />
            <Link href="/products" className="btn-outline shrink-0 self-start lg:self-auto">
              View the Full Catalog <Icon.Arrow className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {CATEGORIES.map((c) => (
              <article
                key={c.slug}
                className="group card relative flex flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-lift"
              >
                <div className="relative aspect-[16/9] overflow-hidden border-b border-ink-100 bg-gradient-to-br from-navy-50 via-white to-leaf-50/60">
                  <CategoryArt kind={c.art} fill className="absolute inset-0 h-full w-full transition duration-500 group-hover:scale-[1.04]" />
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <p className="text-sm font-semibold text-leaf-700">{c.eyebrow}</p>
                  <h3 className="mt-1.5 text-xl">
                    <Link href={`/products/${c.slug}`} className="after:absolute after:inset-0">
                      {c.name}
                    </Link>
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-600">{c.summary}</p>
                  <ul className="mt-4 space-y-1.5 text-sm text-ink-700">
                    {productsIn(c.slug).map((p) => (
                      <li key={p.slug} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-leaf-400" aria-hidden="true" />
                        <Link href={productPath(p)} className="relative z-10 hover:text-navy-800">
                          {p.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-700">
                    Explore {c.name} <Icon.Arrow className="h-4 w-4 transition group-hover:translate-x-1" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Cold chain spotlight */}
      <section className="section">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-14">
          <div>
            <SectionHeading
              eyebrow="Cold Chain Spotlight"
              title="Validated Cold Chain Performance Without the Foam"
              lead="ThermPak insulated mailers and the Medical Insulated Canister replace bulky foam coolers with a system matched to your lanes and your season."
            />
            <div className="mt-8">
              <CheckList
                items={[
                  'Dual-layer ThermPak holds below 8 °C for up to 55 hours',
                  'Adding the Medical Insulated Canister extends hold time to 78 hours',
                  'Up to 80% less storage space and up to 50% lower packaging cost than foam',
                  'Custom branding, seasonal packouts and SOP validation support',
                ]}
              />
            </div>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/products/cold-chain" className="btn-primary">
                Explore Cold Chain Packaging <Icon.Arrow className="h-4 w-4" />
              </Link>
              <Link href="/resources/cold-chain-packout-guide" className="btn-outline">
                Read the Packout Guide
              </Link>
            </div>
          </div>
          <HoldTimeChart />
        </div>
      </section>

      {/* Industries */}
      <section className="section dark-surface relative overflow-hidden bg-navy-950">
        <div className="bg-dots-light pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="container-x relative">
          <SectionHeading
            light
            align="center"
            eyebrow="Industries We Serve"
            title="Built for the Teams That Keep Healthcare Moving"
            lead="Every sector has its own regulatory and operational demands. We know them, and we supply to them."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((ind) => {
              const I = ind.icon;
              return (
                <Link
                  key={ind.id}
                  href={`/industries#${ind.id}`}
                  className="group rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition hover:border-white/25 hover:bg-white/[0.08]"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-leaf-400/15 text-leaf-300 ring-1 ring-leaf-300/30">
                    <I className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 text-lg">{ind.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{ind.short}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Unitech */}
      <section className="section">
        <div className="container-x">
          <SectionHeading
            align="center"
            eyebrow="Why Unitech"
            title="Why Customers Choose Unitech"
            lead="We do not chase trends. We build supply that lasts, relationships that matter and solutions that scale with you."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((pl) => {
              const I = pl.icon;
              return (
                <div key={pl.title} className="card p-7">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-navy-700 to-navy-900 text-white shadow-soft">
                    <I className="h-6 w-6" />
                  </span>
                  <h3 className="mt-6 text-lg">{pl.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-600">{pl.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How we work */}
      <section className="section bg-ink-50">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.35fr]">
          <div>
            <SectionHeading
              eyebrow="How We Work"
              title="From Specification to Shipment"
              lead="Whether you need one SKU or a fully branded kit, the process is the same: clear specifications, qualified sources and a responsive team."
            />
            <Link href="/custom-kitting" className="btn-primary mt-8">
              Custom Kitting and Private Label
            </Link>
          </div>
          <ol className="grid gap-5 sm:grid-cols-2">
            {STEPS.map((s, i) => (
              <li key={s.title} className="card p-7">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-leaf-600 font-display text-base font-bold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-5 text-lg">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Quality strip */}
      <section className="section-sm">
        <div className="container-x">
          <div className="grid items-center gap-10 rounded-[2rem] border border-leaf-200 bg-gradient-to-br from-leaf-50 via-white to-navy-50 p-7 sm:p-12 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <p className="eyebrow">Quality and Compliance</p>
              <h2 className="mt-4 text-3xl sm:text-4xl">Documentation Ready for Your Next Audit</h2>
              <p className="mt-4 text-lg text-ink-600">
                Certificates of Analysis, Safety Data Sheets and technical specifications are available for every product.
                Batch-level records and serialized tracking, where applicable, keep every unit traceable.
              </p>
              <Link href="/quality" className="link mt-6 inline-flex items-center gap-1.5">
                Our Quality Commitments <Icon.Arrow className="h-4 w-4" />
              </Link>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {['FDA-Registered Sources', 'GMP-Compliant Manufacturing', 'ISO-Certified Facilities', 'COA, SDS and Specifications', 'Supplier Qualification', 'Inspected Before Dispatch'].map((t) => (
                <li key={t} className="flex items-center gap-2.5 rounded-xl bg-white px-4 py-3.5 text-sm font-medium text-ink-800 shadow-card">
                  <Icon.Check className="h-4 w-4 shrink-0 text-leaf-600" /> {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Resources */}
      <section className="section">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Resources"
              title="Guides for Buyers and Operators"
              lead="Practical guidance on packouts, sterile components, pharmacy kitting and specimen collection."
            />
            <Link href="/resources" className="btn-outline shrink-0 self-start lg:self-auto">
              All Resources <Icon.Arrow className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {GUIDES.map((g) => (
              <Link key={g.slug} href={`/resources/${g.slug}`} className="card group flex flex-col p-6 transition hover:-translate-y-1 hover:shadow-lift">
                <p className="text-sm font-semibold text-leaf-700">{g.topic}</p>
                <h3 className="mt-2 text-lg leading-snug">{g.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-600">{g.excerpt}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-700">
                  Read the Guide <Icon.Arrow className="h-4 w-4 transition group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ preview */}
      <section className="section bg-ink-50">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-12">
          <SectionHeading
            eyebrow="Questions"
            title="Frequently Asked Questions"
            lead={
              <>
                More answers on ordering, documentation and products in our{' '}
                <Link href="/faq" className="link">
                  full FAQ
                </Link>
                , or call {SITE.phone}.
              </>
            }
          />
          <div className="divide-y divide-ink-200 border-y border-ink-200">
            {HOME_FAQ.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-left text-base font-semibold text-navy-950 sm:text-lg">
                  {f.q}
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-ink-200 bg-white text-navy-700 transition group-open:rotate-45">
                    <Icon.Close className="h-3.5 w-3.5 rotate-45" />
                  </span>
                </summary>
                <p className="mt-3 max-w-2xl leading-relaxed text-ink-600">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
