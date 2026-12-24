/* eslint-disable @next/next/no-img-element */
import type { Metadata } from 'next';
import Link from 'next/link';
import SiteShell from '@/components/site/SiteShell';
import { getCatalog } from '@/lib/catalog';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'All Product Categories – Saku Gums Industries' };

export default async function ProductsPage() {
  const catalog = await getCatalog();
  return (
    <SiteShell>
      <nav className="sp-crumb" aria-label="Breadcrumb"><Link href="/">Home</Link> <span>/</span> Products</nav>
      <h1 className="sp-h1">Our Products</h1>
      <div className="pc-grid">
        {catalog.map((c) => (
          <Link key={c.slug} href={'/category/' + c.slug} className="pc pc-link">
            <span className="pc-img pc-cover">{c.image && <img src={c.image} alt={c.name} loading="lazy" />}</span>
            <strong>{c.name}</strong>
            <em>{c.count} products →</em>
          </Link>
        ))}
      </div>
    </SiteShell>
  );
}
