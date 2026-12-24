import Link from 'next/link';
import Footer from '@/components/sections/Footer';
import { getCatalog } from '@/lib/catalog';
import SiteHeader from './SiteHeader';
import '@/app/site-pages.css';

type Props = {
  title: string;
  subtitle?: React.ReactNode;
  crumbs?: { label: string; href?: string }[];
  heroExtra?: React.ReactNode;
  children: React.ReactNode;
};

// Navbar + page banner + footer used by the product, category and sitemap pages.
export default async function SiteShell({ title, subtitle, crumbs = [], heroExtra, children }: Props) {
  const catalog = await getCatalog();
  return (
    <div className="sp">
      <SiteHeader catalog={catalog} />
      <section className="sp-hero">
        <div className="sp-hero-in">
          <nav className="sp-crumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            {crumbs.map((c) => (
              <span key={c.label}>
                <i>/</i> {c.href ? <Link href={c.href}>{c.label}</Link> : c.label}
              </span>
            ))}
          </nav>
          <h1>{title}</h1>
          {subtitle && <p>{subtitle}</p>}
          {heroExtra}
        </div>
      </section>
      <main className="sp-wrap">{children}</main>
      <Footer catalog={catalog} />
    </div>
  );
}
