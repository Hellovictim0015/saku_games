import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { productView, readProducts } from '@/lib/products';
import { readCategories } from '@/lib/storage';
import Gallery from './Gallery';
import '../../site-pages.css';

export const dynamic = 'force-dynamic';

async function find(slug: string) {
  const p = (await readProducts()).find((x) => x.slug === slug);
  return p ? productView(p) : null;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = await find((await params).slug);
  if (!p) return { title: 'Product not found' };
  return { title: p.title + ' – Saku Gums Industries', description: p.description.slice(0, 160) };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = await find((await params).slug);
  if (!p) notFound();
  const cat = (await readCategories()).find((c) => c.id === p.categoryId);
  const rows = [
    p.usage && { label: 'Usage/Application', value: p.usage },
    p.packagingSize && { label: 'Packaging Size', value: p.packagingSize },
    ...p.specs,
  ].filter(Boolean) as { label: string; value: string }[];

  return (
    <div className="sp">
      <header className="sp-bar">
        <Link href="/" className="sp-logo">
          <img src="/images/logo-sg.png" alt="Saku Gums Industries" />
        </Link>
        <Link href="/#quote" className="sp-cta">Get a Quote</Link>
      </header>

      <main className="sp-wrap">
        <nav className="sp-crumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span>/</span> <Link href="/sitemap.html">Sitemap</Link>
          {cat && (<> <span>/</span> <Link href={'/sitemap.html#' + cat.slug}>{cat.name}</Link></>)} <span>/</span> {p.title}
        </nav>

        <div className="pd">
          <Gallery images={p.imageUrls} alt={p.title} />
          <div className="pd-info">
            <h1 className="sp-h1" style={{ marginTop: 0 }}>{p.title}</h1>
            <p className="pd-price">
              {p.price ? <>₹ {p.price} <small>/ {p.unit}</small></> : 'Price on request'}
            </p>
            <div className="pd-actions">
              <Link href="/#quote" className="sp-cta">Get Best Quote</Link>
              {p.pdfLink && (
                <a href={p.pdfLink} target="_blank" rel="noopener noreferrer" className="sp-cta sp-ghost">📄 View PDF</a>
              )}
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
      </main>
    </div>
  );
}
