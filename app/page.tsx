import Link from 'next/link';
import { HeroArt } from '@/components/art/hero-art';
import { CategoryArt } from '@/components/art/category-art';
import { Icon } from '@/components/icons';
import { CheckList, CtaBand, HoldTimeChart, SectionHeading } from '@/components/ui';
import { CATEGORIES, productPath, productsIn } from '@/lib/products';
import { FAQS } from '@/lib/faq';
import { INDUSTRIES } from '@/lib/industries';
import { SITE } from '@/lib/site';

const PROOF = [
  { value: '78 h', label: 'below 8 °C with the ThermPak and canister system' },
  { value: '2R-50R', label: 'ready-to-use sterile vial sizes, 13 and 20 mm closures' },
  { value: '3-5 days', label: 'typical ship time for in-stock orders' },
  { value: '100%', label: 'of products sourced from FDA-registered, GMP and ISO facilities' },
];

const PILLARS = [
  {
    icon: Icon.Shield,
    title: 'Quality you can document',
    body: 'Every product comes from FDA-registered, GMP-compliant and ISO-certified manufacturers, with COAs, SDSs and specifications on file.',
  },
  {
    icon: Icon.Snow,
    title: 'Cold chain expertise',
    body: 'We design and validate packouts for real shipping lanes and seasons, so medication arrives in range and on time.',
  },
  {
    icon: Icon.Globe,
    title: 'A resilient supply network',
    body: 'A global network of qualified suppliers keeps products available, lead times short and compliance consistent.',
  },
  {
    icon: Icon.Sparkle,
    title: 'Practical innovation',
    body: 'We keep improving product design to save storage space, cut packaging steps and make life easier for patients and staff.',
  },
];

const STEPS = [
  { title: 'Tell us what you need', body: 'Share your products, volumes, shipping lanes and any branding requirements.' },
  { title: 'We source and qualify', body: 'We match each item to a qualified manufacturer and confirm specifications and documentation.' },
  { title: 'We kit, label and pack', body: 'Components are assembled, branded and packed to your specification, ready for your workflow.' },
  { title: 'We ship and support', body: 'Orders ship on schedule, and our team stays on hand for technical and regulatory questions.' },
];

const HOME_FAQ = FAQS.filter((f) =>
  ['What does Unitech Supply do?', 'What is your typical lead time?', 'Do you offer custom packaging, kitting or private label?', 'Do you provide documentation such as COAs, SDSs and DMFs?'].includes(f.q),
);

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="dark-surface relative overflow-hidden bg-navy-night">
        <div className="bg-grid-light mask-fade-b pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="pointer-events-none absolute -left-40 top-20 h-[28rem] w-[28rem] rounded-full bg-leaf-400/10 blur-3xl" aria-hidden="true" />
        <div className="container-x relative grid items-center gap-12 pb-16 pt-14 sm:pt-20 lg:grid-cols-[1.05fr_1fr] lg:pb-24">
          <div className="animate-fade-up">
            <p className="eyebrow-light">Pharmaceutical &amp; healthcare supply partner</p>
            <h1 className="mt-5 text-balance text-[2.6rem] leading-[1.04] sm:text-6xl lg:text-[4.1rem]">
              Cold chain, sterile packaging and pharmacy supplies <span className="text-leaf-300">you can count on.</span>
            </h1>
            <p className="mt-7 max-w-xl text-pretty text-lg leading-relaxed text-white/75 sm:text-xl">
              Unitech Supply helps specialty pharmacies, compounding pharmacies, CROs and healthcare providers ship cold, fill
              sterile and fulfill faster, with qualified sourcing, full documentation and kits built to your specification.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/products" className="btn-light">
                Explore products <Icon.Arrow className="h-4 w-4" />
              </Link>
              <Link href="/contact#quote" className="btn-ghost-light">
                Request a quote
              </Link>
            </div>
            <p className="mt-8 flex items-center gap-2 text-sm text-white/60">
              <Icon.Pin className="h-4 w-4 text-leaf-300" /> Based in Bedford, Massachusetts. Serving healthcare partners in the U.S. and worldwide.
            </p>
          </div>
          <div className="relative mx-auto w-full max-w-[36rem]">
            <HeroArt className="h-auto w-full" />
          </div>
        </div>

        {/* proof strip */}
        <div className="relative border-t border-white/10 bg-navy-950/40 backdrop-blur">
          <dl className="container-x grid grid-cols-2 gap-y-8 py-9 lg:grid-cols-4">
            {PROOF.map((s) => (
              <div key={s.value} className="border-white/10 pr-6 lg:border-l lg:pl-8 lg:first:border-l-0 lg:first:pl-0">
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="block font-display text-3xl font-bold text-white sm:text-[2.1rem]">{s.value}</span>
                  <span className="mt-1.5 block text-sm leading-snug text-white/65">{s.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Product lines */}
      <section className="section bg-soft-sky">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Products & solutions"
              title="Four product lines. One accountable partner."
              lead="From the vial to the patient's doorstep, we supply the components that move medicine and samples safely."
            />
            <Link href="/products" className="btn-outline shrink-0">
              View the full catalog <Icon.Arrow className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {CATEGORIES.map((c) => (
              <article key={c.slug} className="group card relative flex flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-lift">
                <div className="relative aspect-[16/9] overflow-hidden border-b border-ink-100 bg-gradient-to-br from-navy-50 via-white to-leaf-50/60">
                  <CategoryArt kind={c.art} fill className="absolute inset-0 h-full w-full transition duration-500 group-hover:scale-[1.04]" />
                </div>
                <div className="flex flex-1 flex-col p-7 sm:p-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-leaf-700">{c.eyebrow}</p>
                  <h3 className="mt-2 text-xl">
                    <Link href={`/products/${c.slug}`} className="after:absolute after:inset-0">
                      {c.name}
                    </Link>
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-600">{c.summary}</p>
                  <ul className="mt-4 space-y-1.5 text-sm text-ink-700">
                    {productsIn(c.slug).map((p) => (
                      <li key={p.slug} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-leaf-400" aria-hidden="true" />
                        <Link href={productPath(p)} className="relative z-10 hover:text-navy-800">
                          {p.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-700">
                    Explore {c.name.toLowerCase()} <Icon.Arrow className="h-4 w-4 transition group-hover:translate-x-1" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Cold chain spotlight */}
      <section className="section">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Cold chain spotlight"
              title="Lighter packaging. Longer hold times. Fewer temperature excursions."
              lead="ThermPak insulated mailers and the Medical Insulated Canister replace bulky foam coolers with a validated system that fits your lanes and your season."
            />
            <div className="mt-8">
              <CheckList
                items={[
                  'Dual-layer ThermPak holds below 8 °C for up to 55 hours',
                  'Add the Medical Insulated Canister for up to 78 hours',
                  'Up to 80% less storage space and up to 50% lower packaging cost than conventional foam packaging',
                  'Custom branding plus packout and SOP validation support',
                ]}
              />
            </div>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/products/cold-chain" className="btn-primary">
                Explore cold chain packaging <Icon.Arrow className="h-4 w-4" />
              </Link>
              <Link href="/products/cold-chain/thermpak-insulated-mailers" className="btn-outline">
                ThermPak specifications
              </Link>
            </div>
          </div>
          <HoldTimeChart />
        </div>
      </section>

      {/* Who we serve */}
      <section className="section dark-surface relative overflow-hidden bg-navy-950">
        <div className="bg-dots-light pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="container-x relative">
          <SectionHeading
            light
            align="center"
            eyebrow="Who we serve"
            title="Built for the teams that keep healthcare moving."
            lead="Each sector has its own regulatory and operational demands. We know them, and we supply to them."
          />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
            title="Dependable by design."
            lead="We do not chase trends. We build supply that lasts, relationships that matter and solutions that scale with you."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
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
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.35fr]">
          <div>
            <SectionHeading
              eyebrow="How we work"
              title="From specification to shipment, handled."
              lead="Whether you need one SKU or a fully branded kit, the process is the same: clear specifications, qualified sources and a team that answers the phone."
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/custom-kitting" className="btn-primary">
                Custom kitting &amp; private label
              </Link>
            </div>
          </div>
          <ol className="relative grid gap-5 sm:grid-cols-2">
            {STEPS.map((s, i) => (
              <li key={s.title} className="card relative p-7">
                <span className="font-display text-5xl font-extrabold text-navy-100">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-3 text-lg">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Quality strip */}
      <section className="section-sm">
        <div className="container-x">
          <div className="grid items-center gap-10 rounded-[2rem] border border-leaf-200 bg-gradient-to-br from-leaf-50 via-white to-navy-50 p-8 sm:p-12 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <p className="eyebrow">Quality &amp; compliance</p>
              <h2 className="mt-4 text-3xl sm:text-4xl">Documentation ready when your auditors are.</h2>
              <p className="mt-4 text-lg text-ink-600">
                Certificates of Analysis, Safety Data Sheets and technical specifications are available for every product.
                Batch-level records and serialized tracking, where applicable, keep every unit traceable.
              </p>
              <Link href="/quality" className="link mt-6 inline-flex items-center gap-1.5">
                Our quality commitments <Icon.Arrow className="h-4 w-4" />
              </Link>
            </div>
            <ul className="grid grid-cols-2 gap-3">
              {['FDA-registered sources', 'GMP-compliant manufacturing', 'ISO-certified facilities', 'COA, SDS & specs', 'Supplier qualification', 'Inspected before dispatch'].map((t) => (
                <li key={t} className="flex items-center gap-2.5 rounded-xl bg-white px-4 py-3.5 text-sm font-medium text-ink-800 shadow-card">
                  <Icon.Check className="h-4 w-4 shrink-0 text-leaf-600" /> {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ preview */}
      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <SectionHeading
            eyebrow="Questions"
            title="Answers before you ask."
            lead={
              <>
                More on ordering, documentation and products in our{' '}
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
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-left text-lg font-semibold text-navy-950">
                  {f.q}
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-ink-200 text-navy-700 transition group-open:rotate-45">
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
