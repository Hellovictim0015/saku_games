/* eslint-disable @next/next/no-img-element */
import type { Metadata } from 'next';
import SiteShell from '@/components/site/SiteShell';
import { readPosts } from '@/lib/blog';
import '@/app/blog.css';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Blog – Saku Gums Industries', description: 'Articles on textile printing chemicals, thickeners, binders and processing.' };

export default async function BlogPage() {
  const posts = (await readPosts()).filter((p) => p.published);
  return (
    <SiteShell title="Blog" subtitle="Know-how on textile printing and processing." crumbs={[{ label: 'Blog' }]}>
      {!posts.length && <p style={{ textAlign: 'center' }}>No articles yet. Please check back soon.</p>}
      <div className="bl-grid">
        {posts.map((p) => (
          <a key={p.id} className="bl-card" href={'/blog/' + p.slug}>
            {p.cover && <img src={'/uploads/' + p.cover} alt="" loading="lazy" />}
            <div>
              <time dateTime={p.createdAt}>{new Date(p.createdAt).toLocaleDateString('en-IN', { dateStyle: 'medium' })}</time>
              <h2>{p.title}</h2>
              <p>{p.excerpt}</p>
            </div>
          </a>
        ))}
      </div>
    </SiteShell>
  );
}
