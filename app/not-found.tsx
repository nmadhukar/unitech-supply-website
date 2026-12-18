import Link from 'next/link';
import { CategoryArt } from '@/components/art/category-art';

export default function NotFound() {
  return (
    <section className="section">
      <div className="container-x grid items-center gap-10 lg:grid-cols-2">
        <div>
          <p className="eyebrow">Error 404</p>
          <h1 className="mt-4 text-4xl sm:text-5xl">This page went out of range.</h1>
          <p className="lead mt-5">The page you are looking for has moved or no longer exists. Try one of these instead.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/" className="btn-primary">
              Home
            </Link>
            <Link href="/products" className="btn-outline">
              Products
            </Link>
            <Link href="/contact" className="btn-outline">
              Contact
            </Link>
          </div>
        </div>
        <CategoryArt kind="cold-chain" className="w-full rounded-3xl border border-ink-200 shadow-card" />
      </div>
    </section>
  );
}
