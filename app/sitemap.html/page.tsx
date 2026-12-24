import type { Metadata } from 'next';
import Link from 'next/link';
import { groupedProducts } from '@/lib/products';
import SiteShell from '@/components/site/SiteShell';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Sitemap – Saku Gums Industries',
  description: 'All products of Saku Gums Industries – textile printing chemicals, auxiliaries, binders, softeners and more.',
  alternates: { canonical: '/sitemap.html' },
};

export default async function SitemapPage() {
  const groups = await groupedProducts();
  const total = groups.reduce((n, g) => n + g.products.length, 0);

  return (
    <SiteShell>
        <nav className="sp-crumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span>/</span> Sitemap
        </nav>
        <h1 className="sp-h1">Sitemap</h1>

        <ul className="sp-links">
          <li><Link href="/">Home</Link></li>
          <li><Link href="/#about">Who We Are</Link></li>
          <li><Link href="/products">Our Products</Link> <small>({total} products)</small></li>
          <li><a href="/#quote">Contact / Get a Quote</a></li>
        </ul>

        <div className="sp-chips">
          {groups.map(({ category }) => (
            <Link key={category.id} href={'/category/' + category.slug}>{category.name}</Link>
          ))}
        </div>

        {groups.map(({ category, products }) => (
          <section className="sp-group" key={category.id} id={category.slug}>
            <h2><Link href={'/category/' + category.slug}>{category.name}</Link> <small>({products.length})</small></h2>
            <ul className="sp-grid">
              {products.map((p) => (
                <li key={p.id}>
                  <Link href={'/products/' + p.slug} className="sp-prod">
                    <span className="sp-thumb">
                      {p.imageUrls[0] ? <img src={p.imageUrls[0]} alt={p.title} loading="lazy" /> : null}
                    </span>
                    <span className="sp-txt">
                      <strong>{p.title}</strong>
                      <em>{p.price ? '₹ ' + p.price + ' / ' + p.unit : 'Get latest price'}</em>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
        {!groups.length && <p>No products yet.</p>}
    </SiteShell>
  );
}
