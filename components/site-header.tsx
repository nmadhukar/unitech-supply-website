'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Logo } from './logo';
import { Icon } from './icons';
import { NAV, SITE } from '@/lib/site';
import { CATEGORIES, PRODUCTS, productPath } from '@/lib/products';

const CATEGORY_ICON = {
  'cold-chain': Icon.Snow,
  'pharmaceutical-packaging': Icon.Vial,
  'pharmacy-supplies': Icon.Syringe,
  'diagnostic-collection-kits': Icon.Flask,
} as const;

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
    setProductsOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-50">
      {/* utility bar */}
      <div className="hidden bg-navy-950 text-[0.8rem] text-white/75 md:block">
        <div className="container-x flex h-9 items-center justify-between">
          <p className="truncate">Pharmaceutical &amp; healthcare supply partner · Bedford, Massachusetts</p>
          <div className="flex items-center gap-6">
            <a href={SITE.phoneHref} className="inline-flex items-center gap-1.5 transition hover:text-white">
              <Icon.Phone className="h-3.5 w-3.5" /> {SITE.phone}
            </a>
            <a href={`mailto:${SITE.emails.sales}`} className="inline-flex items-center gap-1.5 transition hover:text-white">
              <Icon.Mail className="h-3.5 w-3.5" /> {SITE.emails.sales}
            </a>
          </div>
        </div>
      </div>

      <div
        className={`border-b transition-all duration-300 ${
          scrolled ? 'border-ink-200 bg-white/90 shadow-soft backdrop-blur-xl' : 'border-transparent bg-white'
        }`}
      >
        <div className="container-x flex h-[4.5rem] items-center justify-between gap-6">
          <Link href="/" aria-label={`${SITE.name} home`} className="shrink-0">
            <Logo />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {NAV.map((item) =>
                item.href === '/products' ? (
                  <li
                    key={item.href}
                    className="relative"
                    onMouseEnter={() => setProductsOpen(true)}
                    onMouseLeave={() => setProductsOpen(false)}
                  >
                    <div className="flex items-center">
                      <Link
                        href="/products"
                        className={`rounded-full py-2 pl-3.5 pr-1 text-[0.92rem] font-medium transition ${
                          isActive('/products') ? 'text-navy-800' : 'text-ink-700 hover:text-navy-800'
                        }`}
                      >
                        Products
                      </Link>
                      <button
                        type="button"
                        aria-expanded={productsOpen}
                        aria-controls="products-menu"
                        aria-label="Show product lines"
                        onClick={() => setProductsOpen((v) => !v)}
                        className="rounded-full p-1.5 text-ink-500 hover:text-navy-800"
                      >
                        <Icon.ChevronDown className={`h-4 w-4 transition ${productsOpen ? 'rotate-180' : ''}`} />
                      </button>
                    </div>
                    <div
                      id="products-menu"
                      className={`absolute left-1/2 top-full w-[46rem] -translate-x-1/2 pt-3 transition duration-200 ${
                        productsOpen ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-1 opacity-0'
                      }`}
                    >
                      <div className="grid grid-cols-2 gap-1 rounded-2xl border border-ink-200 bg-white p-3 shadow-lift">
                        {CATEGORIES.map((c) => {
                          const CatIcon = CATEGORY_ICON[c.slug];
                          return (
                            <div key={c.slug} className="rounded-xl p-3 transition hover:bg-navy-50/70">
                              <Link href={`/products/${c.slug}`} className="group flex items-start gap-3">
                                <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-navy-50 text-navy-700 ring-1 ring-navy-100 group-hover:bg-white">
                                  <CatIcon className="h-[1.1rem] w-[1.1rem]" />
                                </span>
                                <span>
                                  <span className="block text-sm font-semibold text-navy-950">{c.name}</span>
                                  <span className="mt-0.5 block text-xs text-ink-500">{c.eyebrow}</span>
                                </span>
                              </Link>
                              <ul className="ml-12 mt-2 space-y-1">
                                {PRODUCTS.filter((p) => p.category === c.slug).map((p) => (
                                  <li key={p.slug}>
                                    <Link href={productPath(p)} className="text-[0.8rem] text-ink-600 hover:text-navy-800">
                                      {p.name}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </li>
                ) : (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`rounded-full px-3.5 py-2 text-[0.92rem] font-medium transition ${
                        isActive(item.href) ? 'text-navy-800' : 'text-ink-700 hover:text-navy-800'
                      }`}
                      aria-current={isActive(item.href) ? 'page' : undefined}
                    >
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link href="/contact#quote" className="btn-primary hidden !px-5 !py-2.5 sm:inline-flex">
              Request a quote
            </Link>
            <button
              type="button"
              className="grid h-11 w-11 place-items-center rounded-full text-navy-900 hover:bg-navy-50 lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <Icon.Close className="h-6 w-6" /> : <Icon.Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* mobile menu */}
      <div
        id="mobile-menu"
        className={`fixed inset-x-0 bottom-0 top-[4.5rem] overflow-y-auto bg-white transition duration-300 md:top-[6.75rem] lg:hidden ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <nav aria-label="Mobile" className="container-x py-6">
          <p className="eyebrow">Products</p>
          <ul className="mt-3 grid gap-1">
            {CATEGORIES.map((c) => {
              const CatIcon = CATEGORY_ICON[c.slug];
              return (
                <li key={c.slug}>
                  <Link href={`/products/${c.slug}`} className="flex items-center gap-3 rounded-xl px-2 py-3 hover:bg-navy-50">
                    <span className="grid h-9 w-9 place-items-center rounded-lg bg-navy-50 text-navy-700">
                      <CatIcon className="h-[1.1rem] w-[1.1rem]" />
                    </span>
                    <span className="font-semibold text-navy-950">{c.name}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <ul className="mt-6 grid gap-1 border-t border-ink-200 pt-6">
            {NAV.filter((n) => n.href !== '/products').map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="block rounded-xl px-2 py-3 text-lg font-semibold text-navy-950 hover:bg-navy-50">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/contact" className="block rounded-xl px-2 py-3 text-lg font-semibold text-navy-950 hover:bg-navy-50">
                Contact
              </Link>
            </li>
          </ul>
          <div className="mt-6 grid gap-3">
            <Link href="/contact#quote" className="btn-primary w-full">
              Request a quote
            </Link>
            <a href={SITE.phoneHref} className="btn-outline w-full">
              <Icon.Phone className="h-4 w-4" /> {SITE.phone}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
