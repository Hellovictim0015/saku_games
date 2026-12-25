/* eslint-disable @next/next/no-img-element */
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SiteShell from '@/components/site/SiteShell';
import { cleanHtml, readPosts } from '@/lib/blog';
import '@/app/blog.css';

export const dynamic = 'force-dynamic';
type Props = { params: Promise<{ slug: string }> };

const find = async (slug: string) => (await readPosts()).find((p) => p.slug === slug && p.published);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await find((await params).slug);
  return p ? { title: p.seoTitle || p.title + ' – Saku Gums Industries', description: p.seoDescription || p.excerpt, keywords: p.seoKeywords || undefined } : {};
}

export default async function PostPage({ params }: Props) {
  const p = await find((await params).slug);
  if (!p) notFound();
  return (
    <SiteShell title={p.title} subtitle={new Date(p.createdAt).toLocaleDateString('en-IN', { dateStyle: 'long' })} crumbs={[{ label: 'Blog', href: '/blog' }, { label: p.title }]}>
      <article className="bl-post">
        {p.cover && <img src={'/uploads/' + p.cover} alt="" />}
        {/* sanitised on save and again here */}
        <div className="blog-content" dangerouslySetInnerHTML={{ __html: cleanHtml(p.content) }} />
      </article>
    </SiteShell>
  );
}
