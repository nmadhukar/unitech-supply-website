import Link from 'next/link';
import Image from 'next/image';
import { Icon } from './icons';
import { CategoryArt, type ArtVariant } from './art/category-art';
import type { Product, Table } from '@/lib/products';
import { PACKOUT_GUIDE, productPath } from '@/lib/products';

// Small shared building blocks used across pages.

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = 'left',
  light = false,
  as: Tag = 'h2',
}: {
  eyebrow?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  align?: 'left' | 'center';
  light?: boolean;
  as?: 'h1' | 'h2';
}) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      {eyebrow && <p className={light ? 'eyebrow-light' : 'eyebrow'}>{eyebrow}</p>}
      <Tag className={`mt-4 text-balance text-3xl sm:text-4xl lg:text-[2.75rem] ${light ? '!text-white' : ''}`}>{title}</Tag>
      {lead && <p className={`mt-5 text-pretty text-lg leading-relaxed ${light ? 'text-white/75' : 'text-ink-600'}`}>{lead}</p>}
    </div>
  );
}

export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1.5 text-[0.8rem] text-white/60">
        {items.map((item, i) => (
          <li key={item.path} className="flex items-center gap-1.5">
            {i > 0 && <span aria-hidden="true">/</span>}
            {i === items.length - 1 ? (
              <span aria-current="page" className="text-white/90">
                {item.name}
              </span>
            ) : (
              <Link href={item.path} className="transition hover:text-white">
                {item.name}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Dark header band for interior pages. */
export function PageHero({
  eyebrow,
  title,
  lead,
  crumbs,
  art,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  crumbs: { name: string; path: string }[];
  art?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="dark-surface relative overflow-hidden bg-navy-night">
      <div className="bg-grid-light mask-fade-b pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-40 -top-40 h-[30rem] w-[30rem] rounded-full bg-frost-400/20 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-48 -left-24 h-[26rem] w-[26rem] rounded-full bg-leaf-400/15 blur-3xl" aria-hidden="true" />
      <div className={`container-x relative grid items-center gap-10 py-14 sm:py-20 ${art ? 'lg:grid-cols-[1.15fr_1fr]' : ''}`}>
        <div className="animate-fade-up">
          <Breadcrumbs items={crumbs} />
          <p className="eyebrow-light mt-8">{eyebrow}</p>
          <h1 className="mt-4 max-w-3xl text-balance text-4xl sm:text-5xl lg:text-[3.4rem]">{title}</h1>
          {lead && <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-white/75">{lead}</p>}
          {children}
        </div>
        {art && <div className="relative mx-auto hidden w-full max-w-md lg:block">{art}</div>}
      </div>
    </section>
  );
}

export function CtaBand({
  title = 'Tell us what you ship. We will build the supply around it.',
  lead = 'Send us your product list, volumes and timeline, and our team will come back with options, pricing and lead times.',
}: {
  title?: string;
  lead?: string;
}) {
  return (
    <section className="section-sm">
      <div className="container-x">
        <div className="dark-surface relative overflow-hidden rounded-[2rem] bg-navy-night px-6 py-14 sm:px-14 sm:py-16">
          <div className="bg-dots-light pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
          <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-leaf-400/25 blur-3xl" aria-hidden="true" />
          <div className="relative grid items-center gap-8 lg:grid-cols-[1.5fr_1fr]">
            <div>
              <h2 className="text-balance text-3xl sm:text-4xl">{title}</h2>
              <p className="mt-4 max-w-2xl text-lg text-white/75">{lead}</p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Link href="/contact#quote" className="btn-light">
                Request a quote <Icon.Arrow className="h-4 w-4" />
              </Link>
              <a href="tel:+18006620130" className="btn-ghost-light">
                <Icon.Phone className="h-4 w-4" /> 800-662-0130
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const DIAGNOSTIC_ART: Record<string, ArtVariant> = {
  'swab-collection-kit': 'swab',
  'oral-fluid-collection-kit': 'saliva',
  'urine-collection-kit': 'urine',
  'dried-blood-spot-collection-kit': 'dbs',
};

/** Product picture: first photo, or the matching illustration when there is no photo. */
export function ProductVisual({ product, priority = false, sizes }: { product: Product; priority?: boolean; sizes?: string }) {
  const img = product.images[0];
  if (img) {
    return (
      <Image
        src={img.src}
        alt={img.alt}
        width={750}
        height={750}
        priority={priority}
        sizes={sizes ?? '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw'}
        className="h-full w-full object-contain mix-blend-multiply"
      />
    );
  }
  return <CategoryArt kind={DIAGNOSTIC_ART[product.slug] ?? 'diagnostics'} className="h-full w-full" />;
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={productPath(product)}
      className="group card flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-lift"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-b from-ink-50 to-white p-6">
        <div className="h-full w-full transition duration-500 group-hover:scale-[1.04]">
          <ProductVisual product={product} />
        </div>
        {product.codes?.[0] && (
          <span className="absolute left-4 top-4 rounded-full bg-white/90 px-2.5 py-1 font-mono text-[0.68rem] font-medium text-ink-600 ring-1 ring-ink-200">
            {product.codes.length > 1 ? `${product.codes.length} codes` : product.codes[0]}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col border-t border-ink-100 p-6">
        <h3 className="text-lg leading-snug">{product.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-600">{product.tagline}</p>
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-700">
          View specifications <Icon.Arrow className="h-4 w-4 transition group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

export function DataTable({ table }: { table: Table }) {
  return (
    <figure>
      <figcaption className="mb-3 text-base font-semibold text-navy-950">{table.title}</figcaption>
      <div className="overflow-x-auto rounded-2xl border border-ink-200">
        <table className="w-full min-w-[32rem] text-left text-sm">
          <thead className="bg-navy-50/70 text-navy-900">
            <tr>
              {table.columns.map((c) => (
                <th key={c} scope="col" className="px-4 py-3 font-semibold">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-100">
            {table.rows.map((r) => (
              <tr key={r.join('|')} className="bg-white">
                {r.map((cell, i) =>
                  i === 0 ? (
                    <th key={i} scope="row" className="px-4 py-3 font-medium text-ink-800">
                      {cell}
                    </th>
                  ) : (
                    <td key={i} className="px-4 py-3 text-ink-600">
                      {cell}
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {table.caption && <p className="mt-2 text-xs text-ink-500">{table.caption}</p>}
    </figure>
  );
}

/** Single-series bar chart: hours below 8 °C for each packout configuration. */
export function HoldTimeChart() {
  const max = 80;
  return (
    <figure className="card p-6 sm:p-8">
      <figcaption>
        <p className="text-base font-semibold text-navy-950">Hours below 8 °C by packout</p>
        <p className="mt-1 text-sm text-ink-500">From Unitech&apos;s seasonal packout guide, based on validation data.</p>
      </figcaption>
      <ul className="mt-7 space-y-5">
        {PACKOUT_GUIDE.map((r) => (
          <li key={r.configuration} title={`${r.configuration} (${r.season.toLowerCase()}, ${r.scenario.toLowerCase()}): ${r.hold}`}>
            <div className="flex items-baseline justify-between gap-4 text-sm">
              <span className="text-ink-700">
                {r.configuration}
                <span className="ml-2 text-xs text-ink-500">
                  {r.scenario}, {r.season.toLowerCase()}
                </span>
              </span>
              <span className="shrink-0 font-semibold tabular-nums text-navy-950">{r.hours} h</span>
            </div>
            <div className="mt-2 h-3.5 rounded-[4px] bg-ink-100">
              <div className="h-full rounded-[4px] bg-navy-700" style={{ width: `${(r.hours / max) * 100}%` }} />
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-3 flex justify-between text-[0.7rem] tabular-nums text-ink-400" aria-hidden="true">
        <span>0 h</span>
        <span>20 h</span>
        <span>40 h</span>
        <span>60 h</span>
        <span>80 h</span>
      </div>
    </figure>
  );
}

export function CheckList({ items, light = false }: { items: readonly string[]; light?: boolean }) {
  return (
    <ul className="space-y-3">
      {items.map((t) => (
        <li key={t} className="flex gap-3">
          <span
            className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${
              light ? 'bg-leaf-400 text-navy-950' : 'bg-leaf-100 text-leaf-700'
            }`}
          >
            <Icon.Check className="h-3.5 w-3.5" />
          </span>
          <span className={light ? 'text-white/85' : 'text-ink-700'}>{t}</span>
        </li>
      ))}
    </ul>
  );
}
