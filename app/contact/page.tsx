import { Icon } from '@/components/icons';
import { PageHero } from '@/components/ui';
import { QuoteForm } from '@/components/quote-form';
import { JsonLd } from '@/components/json-ld';
import { breadcrumbJsonLd } from '@/lib/jsonld';
import { pageMetadata } from '@/lib/metadata';
import { ADDRESS_ONE_LINE, SITE } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Contact Us and Request a Quote',
  description:
    'Contact Unitech Supply in Bedford, MA. Call 800-662-0130, email sales@unitechsupply.com, or request a quote for cold chain, vial, pharmacy and collection products.',
  path: '/contact',
});

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Contact', path: '/contact' },
];

const contactPageJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  name: 'Contact Unitech Supply',
  url: `${SITE.url}/contact`,
  about: { '@id': `${SITE.url}/#organization` },
};

export default function ContactPage() {
  const channels = [
    { icon: Icon.Phone, label: 'Call Us', value: SITE.phone, href: SITE.phoneHref, note: 'Toll-free' },
    { icon: Icon.Mail, label: 'Sales and Quotes', value: SITE.emails.sales, href: `mailto:${SITE.emails.sales}`, note: 'Pricing, orders, samples' },
    { icon: Icon.Mail, label: 'General and Technical', value: SITE.emails.info, href: `mailto:${SITE.emails.info}`, note: 'Documentation, regulatory, support' },
    { icon: Icon.Pin, label: 'Visit', value: ADDRESS_ONE_LINE, href: SITE.mapUrl, note: 'Open in Google Maps' },
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's Talk About Your Supply"
        lead="Whether you need product information, a quote, documentation or a partnership conversation, our team is ready to help."
        crumbs={crumbs}
      />

      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <div className="space-y-4">
            {channels.map((c) => {
              const I = c.icon;
              const external = c.href.startsWith('http');
              return (
                <a
                  key={c.label}
                  href={c.href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="card group flex items-start gap-4 p-5 transition hover:shadow-lift sm:p-6"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-navy-800 text-white transition group-hover:bg-leaf-600">
                    <I className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-ink-500">{c.label}</span>
                    <span className="mt-1 block break-words text-base font-semibold text-navy-950 sm:text-lg">{c.value}</span>
                    <span className="mt-0.5 block text-sm text-ink-500">{c.note}</span>
                  </span>
                </a>
              );
            })}
            <div className="flex gap-3 pt-2">
              <a href={SITE.social.linkedin} target="_blank" rel="noopener noreferrer" className="btn-outline !px-4" aria-label="LinkedIn">
                <Icon.LinkedIn className="h-4 w-4" /> LinkedIn
              </a>
              <a href={SITE.social.youtube} target="_blank" rel="noopener noreferrer" className="btn-outline !px-4" aria-label="YouTube">
                <Icon.YouTube className="h-4 w-4" /> YouTube
              </a>
            </div>
          </div>

          <div id="quote" className="card scroll-mt-32 p-7 sm:p-10">
            <p className="eyebrow">Request a Quote</p>
            <h2 className="mt-3 text-3xl">Tell Us What You Need</h2>
            <p className="mt-3 text-ink-600">
              Share the products, quantities and timeline you have in mind. The more detail you give, the faster we can come back
              with options, pricing and lead times.
            </p>
            <div className="mt-8">
              <QuoteForm salesEmail={SITE.emails.sales} />
            </div>
          </div>
        </div>
      </section>

      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={contactPageJsonLd} />
    </>
  );
}
