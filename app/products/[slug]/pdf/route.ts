import { productPdf } from '@/lib/productPdf';
import { readProducts } from '@/lib/products';
import { readCategories } from '@/lib/storage';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// Product data sheet, built from the current product details on every request.
export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = (await readProducts()).find((x) => x.slug === slug);
  if (!p) return new Response('Not found', { status: 404 });
  const category = (await readCategories()).find((c) => c.id === p.categoryId)?.name || '';
  const pdf = await productPdf(p, category);
  return new Response(new Uint8Array(pdf), {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': 'inline; filename="' + p.slug.replace(/[^a-z0-9-]/g, '') + '.pdf"',
      'Cache-Control': 'no-store',
    },
  });
}
