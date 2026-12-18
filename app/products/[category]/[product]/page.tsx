import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { Icon } from '@/components/icons';
import { Breadcrumbs, CtaBand, DataTable, HoldTimeChart, ProductCard, ProductVisual } from '@/components/ui';
import { JsonLd } from '@/components/json-ld';
import { LEAD_TIME, PRODUCTS, findBySlug, getCategory, getProduct, productPath } from '@/lib/products';
import { GUIDES } from '@/lib/guides';
import { breadcrumbJsonLd, productFaqJsonLd, productJsonLd } from '@/lib/jsonld';
import { pageMetadata } from '@/lib/metadata';
import { SITE } from '@/lib/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ category: p.category, product: p.slug }));
}

export function generateMetadata({ params }: { params: { category: string; product: string } }): Metadata {
  const p = getProduct(params.category, params.product);
  if (!p) return {};
  return pageMetadata({ title: p.name, description: p.summary, path: productPath(p), keywords: p.codes });
}

export default function ProductPage({ params }: { params: { category: string; product: string } }) {
  const product = getProduct(params.category, params.product);
  const category = getCategory(params.category);
  if (!product || !category) notFound();

  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: category.name, path: `/products/${category.slug}` },
    { name: product.name, path: productPath(product) },
  ];
  const related = product.related.map(findBySlug).filter((p): p is NonNullable<typeof p> => Boolean(p));
  const guide = GUIDES.find((g) => g.relatedProducts.includes(product.slug));
  const quoteHref = `/contact?product=${encodeURIComponent(product.name)}#quote`;

  return (
    <>
      {/* Header */}
      <section className="relative overflow-hidden border-b border-ink-200 bg-soft-sky">
        <div className="dark-surface bg-navy-950">
          <div className="container-x py-3">
            <Breadcrumbs items={crumbs} />
          </div>
        </div>
        <div className="container-x grid gap-10 py-10 sm:py-12 lg:grid-cols-2 lg:gap-12 lg:py-16">
          {/* gallery */}
          <div className="min-w-0">
            <div className="card relative aspect-square overflow-hidden bg-white p-6 sm:p-8">
              <ProductVisual product={product} priority sizes="(min-width: 1024px) 40vw, 100vw" />
            </div>
            {product.images.length > 1 && (
              <ul className="mt-4 grid grid-cols-3 gap-3 sm:gap-4">
                {product.images.slice(1, 4).map((img) => (
                  <li key={img.src} className="card aspect-square overflow-hidden bg-white p-2 sm:p-3">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      width={750}
                      height={750}
                      sizes="(min-width: 1024px) 13vw, 30vw"
                      className="h-full w-full object-contain mix-blend-multiply"
                    />
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* summary */}
          <div className="min-w-0 lg:pt-2">
            <Link href={`/products/${category.slug}`} className="eyebrow hover:text-leaf-800">
              {category.name}
            </Link>
            <h1 className="mt-4 text-balance text-[2.1rem] sm:text-5xl">{product.name}</h1>
            <p className="mt-5 text-pretty text-lg leading-relaxed text-ink-600 sm:text-xl">{product.tagline}</p>

            <dl className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-ink-200 bg-ink-200 sm:grid-cols-2">
              {product.keyFacts.map(([k, v]) => (
                <div key={k} className="bg-white p-4 sm:p-5">
                  <dt className="text-sm text-ink-500">{k}</dt>
                  <dd className="mt-1 font-semibold text-navy-950">{v}</dd>
                </div>
              ))}
            </dl>

            {product.codes && (
              <div className="mt-6 flex flex-wrap items-center gap-2">
                <span className="mr-1 text-sm font-semibold text-ink-600">
                  Product Code{product.codes.length > 1 ? 's' : ''}
                </span>
                {product.codes.map((code) => (
                  <span key={code} className="rounded-md bg-white px-2.5 py-1 font-mono text-xs text-navy-900 ring-1 ring-ink-200">
                    {code}
                  </span>
                ))}
              </div>
            )}

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href={quoteHref} className="btn-primary">
                Request a Quote <Icon.Arrow className="h-4 w-4" />
              </Link>
              <a href={SITE.phoneHref} className="btn-outline">
                <Icon.Phone className="h-4 w-4" /> {SITE.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Overview + specs */}
      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
          <div className="min-w-0">
            <h2 className="text-3xl">Product Overview</h2>
            <div className="prose-site mt-6">
              {product.overview.map((para) => (
                <p key={para} className="text-lg">
                  {para}
                </p>
              ))}
            </div>
            <h3 className="mt-10 text-xl">Key Features</h3>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {product.highlights.map((h) => (
                <div key={h.title} className="rounded-2xl border border-ink-200 p-6">
                  <h4 className="text-base">{h.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-ink-600">{h.body}</p>
                </div>
              ))}
            </div>
          </div>

          <aside className="min-w-0 space-y-6">
            <div className="card overflow-hidden">
              <h2 className="border-b border-ink-200 bg-navy-50/60 px-6 py-4 text-lg">Specifications</h2>
              <dl className="divide-y divide-ink-100">
                {product.specs.map(([k, v]) => (
                  <div key={k} className="grid grid-cols-1 gap-1 px-6 py-3.5 text-sm sm:grid-cols-[42%_1fr] sm:gap-4">
                    <dt className="text-ink-500">{k}</dt>
                    <dd className="font-medium text-ink-900">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="card p-6">
              <h2 className="text-lg">Ordering and Customization</h2>
              {product.ordering.moq && (
                <p className="mt-3 text-sm text-ink-700">
                  <span className="font-semibold">Minimum Order:</span> {product.ordering.moq}
                </p>
              )}
              <ul className="mt-3 flex flex-wrap gap-2">
                {product.ordering.customization.map((c) => (
                  <li key={c} className="rounded-full bg-leaf-50 px-3 py-1 text-xs font-medium text-leaf-800 ring-1 ring-leaf-200">
                    {c}
                  </li>
                ))}
              </ul>
              <p className="mt-4 flex gap-2 text-sm leading-relaxed text-ink-600">
                <Icon.Clock className="mt-0.5 h-4 w-4 shrink-0 text-navy-600" /> {LEAD_TIME}
              </p>
              <p className="mt-3 flex gap-2 text-sm leading-relaxed text-ink-600">
                <Icon.Doc className="mt-0.5 h-4 w-4 shrink-0 text-navy-600" /> COA, SDS and technical specifications are available on request.
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* Tables, steps, cold chain data */}
      {(product.tables?.length || product.steps?.length || product.category === 'cold-chain') && (
        <section className="section bg-ink-50">
          <div className="container-x space-y-14">
            {product.steps && (
              <div>
                <h2 className="text-3xl">{product.category === 'cold-chain' ? 'Packing in Three Steps' : 'How It Works'}</h2>
                <ol className="mt-8 grid gap-6 md:grid-cols-3">
                  {product.steps.map((s, i) => (
                    <li key={s.title} className="card p-7">
                      <span className="grid h-10 w-10 place-items-center rounded-full bg-leaf-600 font-semibold text-white">{i + 1}</span>
                      <h3 className="mt-5 text-lg">{s.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-600">{s.body}</p>
                    </li>
                  ))}
                </ol>
              </div>
            )}
            {product.tables?.map((t) => <DataTable key={t.title} table={t} />)}
            {product.category === 'cold-chain' && (
              <div className="grid gap-8 lg:grid-cols-2">
                <HoldTimeChart />
                {product.slug === 'thermpak-insulated-mailers' && (
                  <figure className="card p-6 sm:p-8">
                    <figcaption className="text-base font-semibold text-navy-950">Validation Curve: Dual-Layer ThermPak</figcaption>
                    <p className="mt-1 text-sm text-ink-500">Product temperature over 55 hours, Unitech in green.</p>
                    <Image
                      src="/images/charts/thermpak-validation-curve.webp"
                      alt="Temperature over time: the ThermPak dual-layer mailer stays between 2 and 8 °C for up to 55 hours while four other branded mailers rise above 8 °C between about 25 and 37 hours."
                      width={859}
                      height={400}
                      className="mt-5 h-auto w-full"
                    />
                  </figure>
                )}
              </div>
            )}
            {product.note && (
              <p className="flex gap-3 rounded-2xl border border-frost-200 bg-frost-50 p-5 text-sm leading-relaxed text-frost-900">
                <Icon.Thermometer className="h-5 w-5 shrink-0 text-frost-700" /> {product.note}
              </p>
            )}
          </div>
        </section>
      )}

      {/* Applications + FAQ */}
      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:gap-14">
          <div className="min-w-0">
            <p className="eyebrow">Applications</p>
            <h2 className="mt-4 text-3xl">Where It Is Used</h2>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {product.applications.map((a) => (
                <li key={a} className="flex items-center gap-3 rounded-2xl border border-ink-200 px-5 py-4 font-medium text-ink-800">
                  <Icon.Check className="h-5 w-5 shrink-0 text-leaf-600" /> {a}
                </li>
              ))}
            </ul>
            {guide && (
              <Link
                href={`/resources/${guide.slug}`}
                className="card group mt-8 flex items-center gap-4 p-5 transition hover:shadow-lift"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-navy-50 text-navy-700">
                  <Icon.Doc className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-leaf-700">Related Guide</span>
                  <span className="block font-semibold text-navy-950">{guide.title}</span>
                </span>
                <Icon.Arrow className="ml-auto h-4 w-4 shrink-0 text-ink-400 transition group-hover:translate-x-1 group-hover:text-navy-700" />
              </Link>
            )}
          </div>
          <div className="min-w-0">
            <p className="eyebrow">Questions</p>
            <h2 className="mt-4 text-3xl">Frequently Asked Questions</h2>
            <div className="mt-6 divide-y divide-ink-200 border-y border-ink-200">
              {product.faqs.map((f, i) => (
                <details key={f.q} className="group py-5" open={i === 0}>
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-left font-semibold text-navy-950">
                    {f.q}
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-ink-200 text-navy-700 transition group-open:rotate-45">
                      <Icon.Close className="h-3.5 w-3.5 rotate-45" />
                    </span>
                  </summary>
                  <p className="mt-3 leading-relaxed text-ink-600">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="section-sm bg-soft-sky">
          <div className="container-x">
            <h2 className="text-2xl sm:text-3xl">Related Products</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <ProductCard key={r.slug} product={r} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand title={`Ready to Order ${product.name}?`} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={productJsonLd(product)} />
      <JsonLd data={productFaqJsonLd(product)} />
    </>
  );
}
