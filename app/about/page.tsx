import Link from 'next/link';
import { HeroArt } from '@/components/art/hero-art';
import { Icon } from '@/components/icons';
import { CtaBand, PageHero, SectionHeading } from '@/components/ui';
import { JsonLd } from '@/components/json-ld';
import { breadcrumbJsonLd } from '@/lib/jsonld';
import { pageMetadata } from '@/lib/metadata';
import { ADDRESS_ONE_LINE, SITE } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'About Us',
  description:
    'Unitech Supply is a Bedford, MA pharmaceutical supply partner. Our mission: empower providers, manufacturers and logistics partners through reliable supply.',
  path: '/about',
});

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
];

const VALUES = [
  { title: 'Responsibility', body: 'Reliable access to quality medical products is not just a business for us. It is a responsibility to patients.' },
  { title: 'Integrity', body: 'Clear specifications, honest lead times and documentation that stands up to an audit.' },
  { title: 'Resilience', body: 'A global sourcing footprint and qualified suppliers that keep products available when demand shifts.' },
  { title: 'Partnership', body: 'Long-term relationships with customers, built on responsiveness and solutions that scale.' },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Unitech Supply"
        title="A dependable, agile partner in pharmaceutical supply."
        lead="We help healthcare providers, pharmaceutical companies and research institutions get the packaging, consumables and cold chain solutions they rely on, with quality and compliance built in."
        crumbs={crumbs}
        art={<HeroArt className="w-full" />}
      />

      <section id="mission" className="section">
        <div className="container-x grid items-center gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="eyebrow">Our mission</p>
            <h2 className="mt-4 text-balance text-3xl sm:text-4xl">
              To be a trusted global partner in pharmaceutical supply.
            </h2>
          </div>
          <p className="text-pretty text-xl leading-relaxed text-ink-600">
            We empower healthcare providers, manufacturers and logistics partners through innovation, efficiency and operational
            excellence, so they can focus on patients while we take care of the supply behind them.
          </p>
        </div>
      </section>

      <section className="section-sm">
        <div className="container-x grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v) => (
            <div key={v.title} className="rounded-2xl border border-ink-200 p-7">
              <span className="block h-1 w-10 rounded-full bg-leaf-400" aria-hidden="true" />
              <h3 className="mt-5 text-lg">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-600">{v.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="president" className="section">
        <div className="container-x">
          <div className="relative overflow-hidden rounded-[2rem] bg-ink-50 p-8 sm:p-14">
            <span className="pointer-events-none absolute -top-10 left-6 font-display text-[12rem] font-extrabold leading-none text-navy-100" aria-hidden="true">
              &ldquo;
            </span>
            <div className="relative grid gap-12 lg:grid-cols-[0.8fr_1.6fr]">
              <div>
                <p className="eyebrow">A message from our President</p>
                <div className="mt-8 flex items-center gap-4">
                  <span className="grid h-16 w-16 place-items-center rounded-full bg-navy-800 font-display text-xl font-bold text-white">WM</span>
                  <div>
                    <p className="font-display text-lg font-bold text-navy-950">{SITE.president.name}</p>
                    <p className="text-sm text-ink-500">
                      {SITE.president.title}, {SITE.name}
                    </p>
                  </div>
                </div>
              </div>
              <blockquote className="space-y-5 text-lg leading-relaxed text-ink-700">
                <p className="font-display text-2xl font-semibold leading-snug text-navy-950">
                  At Unitech Supply, we believe that reliable access to high-quality medical and pharmaceutical products is not just a
                  business. It is a responsibility.
                </p>
                <p>
                  In a world shaped by complexity, regulation and rapid change, our role is clear: to be a dependable, agile partner
                  for healthcare providers, pharmaceutical companies and research institutions worldwide. We offer a focused
                  portfolio, from FDA-compliant APIs and precision packaging to temperature-stable cold chain solutions, built to
                  meet the most stringent global standards.
                </p>
                <p>
                  What defines us is not only what we deliver, but how we deliver it. Our international operating model is built on
                  quality control, supply chain resilience and regulatory alignment. With a deep understanding of the U.S.
                  healthcare landscape and a global sourcing footprint, we are uniquely positioned to bridge compliance and
                  efficiency.
                </p>
                <p>
                  At Unitech, we don&apos;t chase trends. We build systems that last, relationships that matter and solutions that
                  scale. Every decision we make is guided by one goal: enabling our partners to perform with confidence, speed and
                  integrity.
                </p>
                <p>Thank you for your trust. We look forward to advancing healthcare together.</p>
                <footer className="pt-2 text-base font-semibold text-navy-900">
                  {SITE.president.name}, {SITE.president.title}
                </footer>
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-soft-sky">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <SectionHeading
            eyebrow="What we do"
            title="Four product lines, one standard of service."
            lead="Cold chain packaging, ready-to-use sterile vial sets, pharmacy supplies and diagnostic collection kits, each available with custom kitting, private label and full documentation."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ['Cold chain packaging', '/products/cold-chain', Icon.Snow],
              ['Sterile vial packaging', '/products/pharmaceutical-packaging', Icon.Vial],
              ['Pharmacy supplies', '/products/pharmacy-supplies', Icon.Syringe],
              ['Diagnostic collection kits', '/products/diagnostic-collection-kits', Icon.Flask],
            ].map(([label, href, I]) => {
              const C = I as typeof Icon.Snow;
              return (
                <Link key={href as string} href={href as string} className="card group flex items-center gap-4 p-5 transition hover:shadow-lift">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-navy-50 text-navy-700">
                    <C className="h-5 w-5" />
                  </span>
                  <span className="font-semibold text-navy-950">{label as string}</span>
                  <Icon.Arrow className="ml-auto h-4 w-4 text-ink-400 transition group-hover:translate-x-1 group-hover:text-navy-700" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-sm">
        <div className="container-x">
          <div className="card grid gap-6 p-8 sm:grid-cols-[auto_1fr_auto] sm:items-center">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-leaf-600 text-white">
              <Icon.Pin className="h-6 w-6" />
            </span>
            <div>
              <h2 className="text-xl">Headquartered in Bedford, Massachusetts</h2>
              <p className="mt-1 text-ink-600">{ADDRESS_ONE_LINE}</p>
            </div>
            <a href={SITE.mapUrl} target="_blank" rel="noopener noreferrer" className="btn-outline">
              Get directions
            </a>
          </div>
        </div>
      </section>

      <CtaBand />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
    </>
  );
}
