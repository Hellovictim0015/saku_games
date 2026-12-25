import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { productView, readProducts } from '@/lib/products';
import { readCategories } from '@/lib/storage';
import ProductCard from '@/components/site/ProductCard';
import SiteShell from '@/components/site/SiteShell';
import Gallery from './Gallery';

export const dynamic = 'force-dynamic';

async function find(slug: string) {
  const p = (await readProducts()).find((x) => x.slug === slug);
  return p ? productView(p) : null;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = await find((await params).slug);
  if (!p) return { title: 'Product not found' };
  return {
    title: p.seoTitle || p.title + ' – Saku Gums Industries',
    description: p.seoDescription || p.shortDescription || p.description.slice(0, 160),
    keywords: p.seoKeywords || undefined,
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = await find((await params).slug);
  if (!p) notFound();
  const cat = (await readCategories()).find((c) => c.id === p.categoryId);
  const all = (await readProducts()).filter((x) => x.id !== p.id);
  // same category first, then others, so there is always something to show
  const related = [...all.filter((x) => x.categoryId === p.categoryId), ...all.filter((x) => x.categoryId !== p.categoryId)]
    .slice(0, 4)
    .map(productView);
  const rows = [
    p.usage && { label: 'Usage/Application', value: p.usage },
    p.packagingSize && { label: 'Packaging Size', value: p.packagingSize },
    ...p.specs,
  ].filter(Boolean) as { label: string; value: string }[];

  return (
    <SiteShell title={p.title} subtitle={p.tagline || cat?.name} crumbs={[{ label: 'Products', href: '/products' }, ...(cat ? [{ label: cat.name, href: '/category/' + cat.slug }] : []), { label: p.title }]}>
        <div className="pd">
          <Gallery images={p.imageUrls} alt={p.title} />
          <div className="pd-info">
            <p className="pd-price">
              {p.price ? <>₹ {p.price} <small>/ {p.unit}</small></> : 'Price on request'}
            </p>
            {p.shortDescription && <p className="pd-short">{p.shortDescription}</p>}
            <div className="pd-actions">
              <a href="/#quote" data-quote={p.title} className="sp-cta">Get a Quote</a>
              {/* an admin-uploaded brochure wins; otherwise the data sheet is generated */}
              <a href={p.pdfLink || '/products/' + p.slug + '/pdf'} target="_blank" rel="noopener noreferrer" className="sp-cta sp-ghost">📄 View PDF</a>
            </div>
            {rows.length > 0 && (
              <table className="pd-table">
                <tbody>
                  {rows.map((r, i) => (
                    <tr key={i}><th>{r.label}</th><td>{r.value}</td></tr>
                  ))}
                </tbody>
              </table>
            )}
            {p.description && <p className="pd-desc">{p.description}</p>}
          </div>
        </div>
        {related.length > 0 && (
          <section className="pd-related">
            <h2>Related Products</h2>
            <div className="pc-grid">
              {related.map((r) => (<ProductCard key={r.id} p={r} />))}
            </div>
          </section>
        )}
    </SiteShell>
  );
}
