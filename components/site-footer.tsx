import Link from 'next/link';
import { Logo } from './logo';
import { Icon } from './icons';
import { SITE, ADDRESS_ONE_LINE } from '@/lib/site';
import { CATEGORIES } from '@/lib/products';

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="dark-surface relative overflow-hidden bg-navy-950 text-white/70">
      <div className="bg-grid-light mask-fade-b pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="container-x relative pb-10 pt-16 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
          <div>
            <Logo mono />
            <p className="mt-5 max-w-xs text-sm leading-relaxed">
              Cold chain packaging, sterile vial sets, pharmacy supplies and diagnostic collection kits, sourced from qualified
              manufacturers and delivered with full documentation.
            </p>
            <p className="mt-5 font-display text-sm font-semibold italic text-leaf-300">{SITE.tagline}</p>
            <div className="mt-6 flex gap-3">
              <a
                href={SITE.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Unitech Supply on LinkedIn"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/15 transition hover:border-white/50 hover:text-white"
              >
                <Icon.LinkedIn className="h-4 w-4" />
              </a>
              <a
                href={SITE.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Unitech Supply on YouTube"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/15 transition hover:border-white/50 hover:text-white"
              >
                <Icon.YouTube className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.16em] !text-white">Products</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {CATEGORIES.map((c) => (
                <li key={c.slug}>
                  <Link href={`/products/${c.slug}`} className="transition hover:text-white">
                    {c.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/custom-kitting" className="transition hover:text-white">
                  Custom kitting &amp; private label
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.16em] !text-white">Company</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                ['About us', '/about'],
                ['Industries we serve', '/industries'],
                ['Quality & compliance', '/quality'],
                ['FAQ', '/faq'],
                ['Contact', '/contact'],
                ['Privacy policy', '/privacy-policy'],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="transition hover:text-white">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.16em] !text-white">Get in touch</h2>
            <address className="mt-4 space-y-3.5 text-sm not-italic">
              <a href={SITE.phoneHref} className="flex items-start gap-3 transition hover:text-white">
                <Icon.Phone className="mt-0.5 h-4 w-4 shrink-0 text-leaf-300" />
                {SITE.phone}
              </a>
              <a href={`mailto:${SITE.emails.sales}`} className="flex items-start gap-3 transition hover:text-white">
                <Icon.Mail className="mt-0.5 h-4 w-4 shrink-0 text-leaf-300" />
                {SITE.emails.sales}
              </a>
              <a href={`mailto:${SITE.emails.info}`} className="flex items-start gap-3 transition hover:text-white">
                <Icon.Mail className="mt-0.5 h-4 w-4 shrink-0 text-leaf-300" />
                {SITE.emails.info}
              </a>
              <a
                href={SITE.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 transition hover:text-white"
              >
                <Icon.Pin className="mt-0.5 h-4 w-4 shrink-0 text-leaf-300" />
                {ADDRESS_ONE_LINE}
              </a>
            </address>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {SITE.name}. All rights reserved.
          </p>
          <p>Products are supplied to healthcare professionals and businesses. Specifications may change; confirm before ordering.</p>
        </div>
      </div>
    </footer>
  );
}
