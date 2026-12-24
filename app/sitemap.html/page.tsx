import type { Metadata } from 'next';
import Link from 'next/link';
import SiteShell from '@/components/site/SiteShell';
import { groupedProducts } from '@/lib/products';
import SitemapBrowser from './SitemapBrowser';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Sitemap – Saku Gums Industries',
  description: 'All products of Saku Gums Industries – textile printing chemicals, auxiliaries, binders, softeners and more.',
  alternates: { canonical: '/sitemap.html' },
};

export default async function SitemapPage() {
  const groups = await groupedProducts();
  const total = groups.reduce((n, g) => n + g.products.length, 0);
  const data = groups.map((g) => ({
    name: g.category.name,
    slug: g.category.slug,
    products: g.products.map((p) => ({
      title: p.title,
      slug: p.slug,
      price: p.price ? '₹ ' + p.price + ' / ' + p.unit : '',
      image: p.imageUrls[0] || '',
    })),
  }));

  return (
    <SiteShell
      title="Sitemap"
      subtitle="Every page and product of Saku Gums Industries in one place."
      crumbs={[{ label: 'Sitemap' }]}
      heroExtra={
        <div className="sm-stats">
          <div><b>{total}</b><span>Products</span></div>
          <div><b>{groups.length}</b><span>Categories</span></div>
          <div><b>2013</b><span>Since</span></div>
        </div>
      }
    >
      <div className="sm-quick">
        {[
          { href: '/', t: 'Home', d: 'Start here' },
          { href: '/#about', t: 'Who We Are', d: 'About our company' },
          { href: '/products', t: 'Our Products', d: 'Browse by category' },
          { href: '/#quote', t: 'Get a Quote', d: 'Pricing and samples' },
        ].map((l) => (
          <Link key={l.t} href={l.href}>
            <strong>{l.t}</strong>
            <span>{l.d}</span>
          </Link>
        ))}
      </div>
      <SitemapBrowser groups={data} />
    </SiteShell>
  );
}
