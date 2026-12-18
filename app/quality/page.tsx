import Link from 'next/link';
import { Icon } from '@/components/icons';
import { CtaBand, PageHero, SectionHeading } from '@/components/ui';
import { JsonLd } from '@/components/json-ld';
import { breadcrumbJsonLd } from '@/lib/jsonld';
import { pageMetadata } from '@/lib/metadata';
import { SITE } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Quality and Compliance',
  description:
    'Products from FDA-registered, GMP-compliant and ISO-certified facilities, with COAs, SDSs, batch documentation and traceability for every unit we deliver.',
  path: '/quality',
});

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Quality and Compliance', path: '/quality' },
];

const PRINCIPLES = [
  {
    icon: Icon.Factory,
    title: 'Qualified Sources',
    body: 'All products come from FDA-registered, GMP-compliant and ISO-certified manufacturing facilities. Every supplier is qualified before we buy from them.',
  },
  {
    icon: Icon.Doc,
    title: 'Complete Documentation',
    body: 'Certificates of Analysis, Safety Data Sheets and technical specifications are available for all products.',
  },
  {
    icon: Icon.Layers,
    title: 'Batch-Level Traceability',
    body: 'We keep batch-level documentation and use serialized tracking where applicable, so every unit can be traced.',
  },
  {
    icon: Icon.Shield,
    title: 'Inspected Before Dispatch',
    body: 'All products are inspected and verified before they leave us, so what arrives matches what you specified.',
  },
];

const FRAMEWORKS = [
  { name: 'FDA 21 CFR', body: 'Products are sourced to the relevant U.S. FDA regulations for their category.' },
  { name: 'USP standards', body: 'Applicable USP standards for pharmaceutical packaging and consumables.' },
  { name: 'ISO certification', body: 'ISO-certified manufacturing, including ISO 13485 for medical device consumables where stated.' },
  { name: 'FDA 510(k)', body: 'Device clearance where applicable; our insulin syringes are FDA 510(k) cleared.' },
];

const DOCS = [
  ['Certificate of Analysis (COA)', 'All products'],
  ['Safety Data Sheet (SDS)', 'All products'],
  ['Technical Specifications', 'All products'],
  ['Drug Master File (DMF) Information', 'Registered APIs, on request under confidentiality agreement'],
  ['Packout Validation Support', 'Cold chain configurations'],
];

export default function QualityPage() {
  return (
    <>
      <PageHero
        eyebrow="Quality and Compliance"
        title="Every Unit Sourced, Documented and Traceable"
        lead="Quality is not a department at Unitech. It is how we choose suppliers, how we keep records and how we check every order before it ships."
        crumbs={crumbs}
      />

      <section className="section">
        <div className="container-x grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PRINCIPLES.map((pr) => {
            const I = pr.icon;
            return (
              <div key={pr.title} className="card p-7">
                <I className="h-7 w-7 text-leaf-600" />
                <h2 className="mt-5 text-lg">{pr.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-600">{pr.body}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="section bg-ink-50">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Regulatory Frameworks"
              title="Aligned with U.S. and Global Standards"
              lead="Depending on the product, our sourcing aligns with the frameworks below. Ask us for the documents that apply to the items you buy."
            />
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {FRAMEWORKS.map((f) => (
              <li key={f.name} className="rounded-2xl border border-ink-200 bg-white p-6">
                <p className="font-display text-lg font-bold text-navy-900">{f.name}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">{f.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <SectionHeading
            eyebrow="Documentation"
            title="The Paperwork, Ready When You Need It"
            lead={
              <>
                Request documents from{' '}
                <a href={`mailto:${SITE.emails.info}`} className="link">
                  {SITE.emails.info}
                </a>
                . Our regulatory specialists and product engineers will route your request to the right expert.
              </>
            }
          />
          <div className="overflow-hidden rounded-2xl border border-ink-200">
            <table className="w-full text-left text-sm">
              <thead className="bg-navy-50/70 text-navy-900">
                <tr>
                  <th scope="col" className="px-5 py-3 font-semibold">
                    Document
                  </th>
                  <th scope="col" className="px-5 py-3 font-semibold">
                    Available For
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink-100">
                {DOCS.map(([d, a]) => (
                  <tr key={d}>
                    <th scope="row" className="px-5 py-3.5 font-medium text-ink-800">
                      {d}
                    </th>
                    <td className="px-5 py-3.5 text-ink-600">{a}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section-sm">
        <div className="container-x">
          <p className="rounded-2xl border border-ink-200 bg-ink-50 p-6 text-sm leading-relaxed text-ink-600">
            Regulatory status varies by product and market. Product pages list the standards that apply to each item; contact us
            to confirm requirements for your application before ordering. See also our{' '}
            <Link href="/faq" className="link">
              FAQ
            </Link>
            .
          </p>
        </div>
      </section>

      <CtaBand title="Need Documents for an Audit or Supplier Review?" lead="Tell us the products and documents you need and our team will prepare them." />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
    </>
  );
}
