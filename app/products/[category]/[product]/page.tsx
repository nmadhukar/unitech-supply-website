import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { Icon } from '@/components/icons';
import { Breadcrumbs, CheckList, CtaBand, DataTable, HoldTimeChart, ProductCard, ProductVisual } from '@/components/ui';
import { JsonLd } from '@/components/json-ld';
import { LEAD_TIME, PRODUCTS, findBySlug, getCategory, getProduct, productPath } from '@/lib/products';
import { breadcrumbJsonLd, productJsonLd } from '@/lib/jsonld';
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
        <div className="container-x grid gap-12 py-12 lg:grid-cols-2 lg:py-16">
          {/* gallery */}
          <div>
            <div className="card relative aspect-square overflow-hidden bg-white p-8">
              <div className="relative h-full w-full">
                <ProductVisual product={product} priority sizes="(min-width: 1024px) 40vw, 100vw" />
              </div>
            </div>
            {product.images.length > 1 && (
              <ul className="mt-4 grid grid-cols-3 gap-4">
                {product.images.slice(1, 4).map((img) => (
                  <li key={img.src} className="card aspect-square overflow-hidden bg-white p-3">
                    <Image src={img.src} alt={img.alt} width={750} height={750} sizes="(min-width: 1024px) 13vw, 30vw" className="h-full w-full object-contain mix-blend-multiply" />
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* summary */}
          <div className="lg:pt-4">
            <Link href={`/products/${category.slug}`} className="eyebrow hover:text-leaf-800">
              {category.name}
            </Link>
            <h1 className="mt-4 text-balance text-4xl sm:text-5xl">{product.name}</h1>
            <p className="mt-5 text-pretty text-xl leading-relaxed text-ink-600">{product.tagline}</p>
            {product.codes && (
              <div className="mt-6 flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-500">Product code{product.codes.length > 1 ? 's' : ''}</span>
                {product.codes.map((code) => (
                  <span key={code} className="rounded-md bg-white px-2.5 py-1 font-mono text-xs text-navy-900 ring-1 ring-ink-200">
                    {code}
                  </span>
                ))}
              </div>
            )}
            <div className="mt-8">
              <CheckList items={product.highlights.map((h) => h.title)} />
            </div>
            <dl className="mt-8 grid grid-cols-2 gap-4 rounded-2xl border border-ink-200 bg-white p-5 text-sm">
              <div>
                <dt className="text-ink-500">Minimum order</dt>
                <dd className="mt-1 font-semibold text-navy-950">{product.ordering.moq ?? 'Ask us'}</dd>
              </div>
              <div>
                <dt className="text-ink-500">Customization</dt>
                <dd className="mt-1 font-semibold text-navy-950">{product.ordering.customization[0]}</dd>
              </div>
            </dl>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={quoteHref} className="btn-primary">
                Request a quote <Icon.Arrow className="h-4 w-4" />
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
        <div className="container-x grid gap-14 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 className="text-3xl">Overview</h2>
            <div className="prose-site mt-6">
              {product.overview.map((para) => (
                <p key={para} className="text-lg">
                  {para}
                </p>
              ))}
            </div>
            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {product.highlights.map((h) => (
                <div key={h.title} className="rounded-2xl border border-ink-200 p-6">
                  <h3 className="text-base">{h.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-600">{h.body}</p>
                </div>
              ))}
            </div>
          </div>

          <aside className="space-y-8">
            <div className="card overflow-hidden">
              <h2 className="border-b border-ink-200 bg-navy-50/60 px-6 py-4 text-lg">Specifications</h2>
              <dl className="divide-y divide-ink-100">
                {product.specs.map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[42%_1fr] gap-4 px-6 py-3.5 text-sm">
                    <dt className="text-ink-500">{k}</dt>
                    <dd className="font-medium text-ink-900">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="card p-6">
              <h2 className="text-lg">Ordering &amp; customization</h2>
              {product.ordering.moq && (
                <p className="mt-3 text-sm text-ink-700">
                  <span className="font-semibold">Minimum order:</span> {product.ordering.moq}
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
                <Icon.Doc className="mt-0.5 h-4 w-4 shrink-0 text-navy-600" /> COA, SDS and technical specifications available on request.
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
                <h2 className="text-3xl">{product.category === 'cold-chain' ? 'Packing in three steps' : 'How it works'}</h2>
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
                    <figcaption className="text-base font-semibold text-navy-950">Validation curve: dual-layer ThermPak</figcaption>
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

      {/* Applications */}
      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="eyebrow">Applications</p>
            <h2 className="mt-4 text-3xl">Where it is used</h2>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {product.applications.map((a) => (
              <li key={a} className="flex items-center gap-3 rounded-2xl border border-ink-200 px-5 py-4 font-medium text-ink-800">
                <Icon.Check className="h-5 w-5 shrink-0 text-leaf-600" /> {a}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="section-sm bg-soft-sky">
          <div className="container-x">
            <h2 className="text-2xl sm:text-3xl">Related products</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <ProductCard key={r.slug} product={r} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand title={`Ready to order ${product.name}?`} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={productJsonLd(product)} />
    </>
  );
}
