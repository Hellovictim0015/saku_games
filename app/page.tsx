import HomePage from '@/components/HomePage';
import { readPosts } from '@/lib/blog';
import { getCatalog } from '@/lib/catalog';

export const dynamic = 'force-dynamic';

export default async function Page() {
  const posts = (await readPosts())
    .filter((p) => p.published)
    .slice(0, 3)
    .map((p) => ({ tag: new Date(p.createdAt).toLocaleDateString('en-IN', { dateStyle: 'medium' }), t: p.title, d: p.excerpt, img: p.cover ? '/uploads/' + p.cover : '/images/blog-thickener.webp', href: '/blog/' + p.slug }));
  return <HomePage catalog={await getCatalog()} posts={posts} />;
}
