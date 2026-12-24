import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ProductCard from '@/components/site/ProductCard';
import SiteShell from '@/components/site/SiteShell';
import { productView, readProducts } from '@/lib/products';
import { readCategories } from '@/lib/storage';

export const dynamic = 'force-dynamic';

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = (await readCategories()).find((x) => x.slug === slug);
  return { title: c ? c.name + ' – Saku Gums Industries' : 'Category not found' };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const [cats, prods] = await Promise.all([readCategories(), readProducts()]);
  const cat = cats.find((c) => c.slug === slug);
  if (!cat) notFound();
  const list = prods.filter((p) => p.categoryId === cat.id).map(productView);

  return (
    <SiteShell>
      <nav className="sp-crumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link> <span>/</span> <Link href="/products">Products</Link> <span>/</span> {cat.name}
      </nav>
      <h1 className="sp-h1">{cat.name}</h1>
      <div className="cat-layout">
        <aside className="cat-side" aria-label="Categories">
          {cats.map((c) => (
            <Link key={c.id} href={'/category/' + c.slug} className={c.id === cat.id ? 'on' : ''}>{c.name}</Link>
          ))}
        </aside>
        <div>
          {cat.description && <p className="pd-desc" style={{ marginBottom: 18 }}>{cat.description}</p>}
          {list.length ? (
            <div className="pc-grid">
              {list.map((p) => (<ProductCard key={p.id} p={p} />))}
            </div>
          ) : (
            <p>No products in this category yet.</p>
          )}
        </div>
      </div>
    </SiteShell>
  );
}
