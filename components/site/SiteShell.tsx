/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import Footer from '@/components/sections/Footer';
import { getCatalog } from '@/lib/catalog';
import '@/app/site-pages.css';

// Header + footer used by the product, category and sitemap pages.
export default async function SiteShell({ children }: { children: React.ReactNode }) {
  const catalog = await getCatalog();
  return (
    <div className="sp">
      <header className="sp-bar">
        <Link href="/" className="sp-logo">
          <img src="/images/logo-sg.png" alt="Saku Gums Industries" />
        </Link>
        <nav className="sp-nav" aria-label="Main">
          <Link href="/">Home</Link>
          <Link href="/#about">About Us</Link>
          <div className="sp-dd">
            <Link href="/products">Products ▾</Link>
            <div className="sp-ddm">
              {catalog.map((c) => (
                <Link key={c.slug} href={'/category/' + c.slug}>{c.name}</Link>
              ))}
            </div>
          </div>
          <Link href="/sitemap.html">Sitemap</Link>
        </nav>
        <a href="/#quote" className="sp-cta">Get a Quote</a>
      </header>
      <main className="sp-wrap">{children}</main>
      <Footer catalog={catalog} />
    </div>
  );
}
