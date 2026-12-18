import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { Icon } from '@/components/icons';
import { CtaBand, PageHero, ProductCard } from '@/components/ui';
import { JsonLd } from '@/components/json-ld';
import { GUIDES, getGuide } from '@/lib/guides';
import { findBySlug } from '@/lib/products';
import { articleJsonLd, breadcrumbJsonLd } from '@/lib/jsonld';
import { pageMetadata } from '@/lib/metadata';
import { SITE } from '@/lib/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const g = getGuide(params.slug);
  if (!g) return {};
  return pageMetadata({ title: g.title, description: g.description, path: `/resources/${g.slug}` });
}

function anchor(heading: string): string {
  return heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', {
    timeZone: 'UTC',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function GuidePage({ params }: { params: { slug: string } }) {
  const guide = getGuide(params.slug);
  if (!guide) notFound();

  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Resources', path: '/resources' },
    { name: guide.title, path: `/resources/${guide.slug}` },
  ];
  const related = guide.relatedProducts.map(findBySlug).filter((p): p is NonNullable<typeof p> => Boolean(p));
  const others = GUIDES.filter((g) => g.slug !== guide.slug);

  return (
    <>
      <PageHero eyebrow={guide.topic} title={guide.title} lead={guide.excerpt} crumbs={crumbs}>
        <p className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/70">
          <span className="inline-flex items-center gap-1.5">
            <Icon.Clock className="h-4 w-4 text-leaf-300" /> {guide.readMinutes} Min Read
          </span>
          <span>
            Published <time dateTime={guide.published}>{formatDate(guide.published)}</time>
          </span>
          <span>By the {SITE.name} Team</span>
        </p>
      </PageHero>

      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-16">
          <article className="min-w-0 max-w-3xl">
            <div className="rounded-2xl border border-leaf-200 bg-leaf-50/70 p-6 sm:p-8">
              <h2 className="text-xl">Key Takeaways</h2>
              <ul className="mt-4 space-y-3">
                {guide.takeaways.map((t) => (
                  <li key={t} className="flex gap-3 text-ink-700">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-leaf-600 text-white">
                      <Icon.Check className="h-3.5 w-3.5" />
                    </span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="prose-site mt-10">
              {guide.sections.map((s) => (
                <section key={s.heading} id={anchor(s.heading)} className="scroll-mt-32">
                  <h2>{s.heading}</h2>
                  {s.paragraphs?.map((para) => (
                    <p key={para} className="text-[1.05rem]">
                      {para}
                    </p>
                  ))}
                  {s.bullets && (
                    <ul>
                      {s.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>

            <div className="mt-12 rounded-2xl border border-ink-200 bg-ink-50 p-6 text-sm leading-relaxed text-ink-600 sm:p-7">
              This guide offers general information for supply and operations teams. Always follow your product labeling, your
              standard operating procedures and the regulations that apply to your organization.
            </div>
          </article>

          <aside className="space-y-6 lg:sticky lg:top-32 lg:self-start">
            <nav aria-label="In this guide" className="rounded-2xl border border-ink-200 p-6">
              <h2 className="text-base">In This Guide</h2>
              <ol className="mt-4 space-y-2.5 text-sm">
                {guide.sections.map((s) => (
                  <li key={s.heading}>
                    <a href={`#${anchor(s.heading)}`} className="text-ink-600 transition hover:text-navy-800">
                      {s.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
            <div className="dark-surface rounded-2xl bg-navy-night p-6">
              <h2 className="text-base">Talk to Our Team</h2>
              <p className="mt-2 text-sm leading-relaxed text-white/75">
                Get product recommendations, samples and pricing for your application.
              </p>
              <div className="mt-5 grid gap-2.5">
                <Link href="/contact#quote" className="btn-light w-full !py-2.5">
                  Request a Quote
                </Link>
                <a href={SITE.phoneHref} className="btn-ghost-light w-full !py-2.5">
                  <Icon.Phone className="h-4 w-4" /> {SITE.phone}
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section-sm bg-soft-sky">
          <div className="container-x">
            <h2 className="text-2xl sm:text-3xl">Products Mentioned in This Guide</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section-sm">
        <div className="container-x">
          <h2 className="text-2xl sm:text-3xl">More Guides</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {others.map((g) => (
              <Link key={g.slug} href={`/resources/${g.slug}`} className="card group flex flex-col p-6 transition hover:shadow-lift">
                <p className="text-sm font-semibold text-leaf-700">{g.topic}</p>
                <h3 className="mt-2 flex-1 text-lg leading-snug">{g.title}</h3>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-700">
                  Read the Guide <Icon.Arrow className="h-4 w-4 transition group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={articleJsonLd(guide)} />
    </>
  );
}
