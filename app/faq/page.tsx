import { Icon } from '@/components/icons';
import { CtaBand, PageHero } from '@/components/ui';
import { JsonLd } from '@/components/json-ld';
import { FAQS, type Faq } from '@/lib/faq';
import { breadcrumbJsonLd, faqJsonLd } from '@/lib/jsonld';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: 'Frequently Asked Questions',
  description:
    'Answers on Unitech Supply lead times, minimum orders, samples, COAs and SDSs, regulatory compliance, custom kitting, ThermPak hold times and vial sterilization.',
  path: '/faq',
});

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'FAQ', path: '/faq' },
];

const GROUPS: Faq['group'][] = ['Working with Us', 'Ordering', 'Quality and Compliance', 'Products'];

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Frequently Asked Questions"
        lead="Quick answers about ordering, documentation, compliance and our products. Can't find what you need? Call 800-662-0130."
        crumbs={crumbs}
      />
      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-[16rem_1fr]">
          <nav aria-label="FAQ topics" className="lg:sticky lg:top-32 lg:self-start">
            <ul className="flex flex-wrap gap-2 lg:flex-col">
              {GROUPS.map((g) => (
                <li key={g}>
                  <a
                    href={`#${g.toLowerCase().replace(/[^a-z]+/g, '-')}`}
                    className="block rounded-full border border-ink-200 px-4 py-2 text-sm font-medium text-ink-700 transition hover:border-navy-300 hover:text-navy-800 lg:rounded-xl"
                  >
                    {g}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-14">
            {GROUPS.map((g) => (
              <section key={g} id={g.toLowerCase().replace(/[^a-z]+/g, '-')}>
                <h2 className="text-2xl">{g}</h2>
                <div className="mt-4 divide-y divide-ink-200 border-y border-ink-200">
                  {FAQS.filter((f) => f.group === g).map((f) => (
                    <details key={f.q} className="group py-5" open>
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-left text-lg font-semibold text-navy-950">
                        <h3 className="text-lg">{f.q}</h3>
                        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-ink-200 text-navy-700 transition group-open:rotate-45">
                          <Icon.Close className="h-3.5 w-3.5 rotate-45" />
                        </span>
                      </summary>
                      <p className="mt-3 max-w-3xl leading-relaxed text-ink-600">{f.a}</p>
                    </details>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={faqJsonLd()} />
    </>
  );
}
