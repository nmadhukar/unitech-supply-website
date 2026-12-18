import Link from 'next/link';
import { Icon } from '@/components/icons';
import { CheckList, CtaBand, PageHero } from '@/components/ui';
import { JsonLd } from '@/components/json-ld';
import { INDUSTRIES } from '@/lib/industries';
import { getCategory } from '@/lib/products';
import { breadcrumbJsonLd } from '@/lib/jsonld';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: 'Industries We Serve',
  description:
    'Unitech Supply serves specialty and compounding pharmacies, pharmaceutical manufacturers, CROs, hospitals, diagnostic labs and cold chain logistics providers.',
  path: '/industries',
});

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Industries', path: '/industries' },
];

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries we serve"
        title="Supply built around the way your sector works."
        lead="Regulations, volumes and shipping lanes differ from one customer to the next. We tailor products, documentation and packaging to each."
        crumbs={crumbs}
      >
        <nav aria-label="Industries" className="mt-8 flex flex-wrap gap-2">
          {INDUSTRIES.map((ind) => (
            <a
              key={ind.id}
              href={`#${ind.id}`}
              className="rounded-full border border-white/20 px-4 py-2 text-sm text-white/85 transition hover:border-white/60 hover:text-white"
            >
              {ind.name}
            </a>
          ))}
        </nav>
      </PageHero>

      <div className="section">
        <div className="container-x space-y-8">
          {INDUSTRIES.map((ind, i) => {
            const I = ind.icon;
            return (
              <section key={ind.id} id={ind.id} className="card grid gap-10 overflow-hidden p-8 sm:p-10 lg:grid-cols-[1.2fr_1fr]">
                <div>
                  <span className={`grid h-14 w-14 place-items-center rounded-2xl ${i % 2 ? 'bg-leaf-600' : 'bg-navy-800'} text-white shadow-soft`}>
                    <I className="h-7 w-7" />
                  </span>
                  <h2 className="mt-6 text-2xl sm:text-3xl">{ind.name}</h2>
                  <p className="mt-4 text-lg leading-relaxed text-ink-600">{ind.body}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {ind.lines.map((slug) => {
                      const c = getCategory(slug)!;
                      return (
                        <Link
                          key={slug}
                          href={`/products/${slug}`}
                          className="inline-flex items-center gap-1.5 rounded-full bg-navy-50 px-3.5 py-1.5 text-sm font-medium text-navy-800 ring-1 ring-navy-100 transition hover:bg-navy-100"
                        >
                          {c.name} <Icon.Arrow className="h-3.5 w-3.5" />
                        </Link>
                      );
                    })}
                  </div>
                </div>
                <div className="rounded-2xl bg-ink-50 p-6 sm:p-7">
                  <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-leaf-700">How we help</h3>
                  <div className="mt-5">
                    <CheckList items={ind.needs} />
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </div>

      <CtaBand />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
    </>
  );
}
