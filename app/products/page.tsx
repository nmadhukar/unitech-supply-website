import Link from 'next/link';
import { CategoryArt } from '@/components/art/category-art';
import { Icon } from '@/components/icons';
import { CtaBand, PageHero, ProductCard, SectionHeading } from '@/components/ui';
import { JsonLd } from '@/components/json-ld';
import { CATEGORIES, PRODUCTS, productsIn } from '@/lib/products';
import { breadcrumbJsonLd, itemListJsonLd } from '@/lib/jsonld';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: 'Products: Cold Chain, Vials, Pharmacy & Collection Kits',
  description:
    'Browse the Unitech Supply catalog: ThermPak cold chain mailers, RTU sterile vial sets, injection kits, insulin syringes, prep pads and diagnostic collection kits.',
  path: '/products',
});

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Products', path: '/products' },
];

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Products & solutions"
        title="Everything you need to ship cold, fill sterile and fulfill faster."
        lead="Four product lines, sourced from FDA-registered, GMP-compliant and ISO-certified manufacturers and backed by full documentation. Every item can be customized, branded or built into a kit."
        crumbs={crumbs}
        art={<CategoryArt kind="cold-chain" className="w-full rounded-3xl bg-white/95 shadow-lift" />}
      >
        <nav aria-label="Product lines" className="mt-8 flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <a
              key={c.slug}
              href={`#${c.slug}`}
              className="rounded-full border border-white/20 px-4 py-2 text-sm text-white/85 transition hover:border-white/60 hover:text-white"
            >
              {c.name}
            </a>
          ))}
        </nav>
      </PageHero>

      {CATEGORIES.map((c, i) => (
        <section key={c.slug} id={c.slug} className={`section ${i % 2 === 1 ? 'bg-ink-50' : ''}`}>
          <div className="container-x">
            <div className="grid items-end gap-8 lg:grid-cols-[1.4fr_1fr]">
              <SectionHeading eyebrow={c.eyebrow} title={c.name} lead={c.intro[0]} />
              <div className="lg:text-right">
                <Link href={`/products/${c.slug}`} className="btn-outline">
                  {c.name} overview <Icon.Arrow className="h-4 w-4" />
                </Link>
              </div>
            </div>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {productsIn(c.slug).map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        </section>
      ))}

      <CtaBand title="Need something not listed here?" lead="We source to specification. Tell us the product, standard and volume you need and we will find a qualified option." />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={itemListJsonLd('Unitech Supply products', PRODUCTS)} />
    </>
  );
}
