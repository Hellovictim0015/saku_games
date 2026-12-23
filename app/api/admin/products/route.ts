import { NextResponse } from 'next/server';
import { isAdmin } from '@/lib/auth';
import { applyProductForm } from '@/lib/productForm';
import { readProducts, writeProducts, productView, type Product } from '@/lib/products';
import { newId, readCategories, removeImage, slugify, withLock } from '@/lib/storage';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const unauthorized = () => NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

export async function GET() {
  if (!(await isAdmin())) return unauthorized();
  return NextResponse.json((await readProducts()).map(productView));
}

export async function POST(req: Request) {
  if (!(await isAdmin())) return unauthorized();
  const form = await req.formData().catch(() => null);
  if (!form) return NextResponse.json({ error: 'Invalid form data' }, { status: 400 });
  try {
    const out = await withLock(async () => {
      const [list, cats] = await Promise.all([readProducts(), readCategories()]);
      const blank: Product = {
        id: newId(), title: '', slug: '', categoryId: '', price: '', unit: 'Kg', usage: '', packagingSize: '',
        description: '', specs: [], pdfUrl: '', pdfFile: '', images: ['', '', '', ''],
        order: list.length ? Math.max(...list.map((p) => p.order)) + 1 : 1,
        createdAt: new Date().toISOString(),
      };
      const { product, created } = await applyProductForm(form, blank);
      try {
        if (!cats.some((c) => c.id === product.categoryId)) throw new Error('Please choose a category');
        let slug = slugify(product.title);
        const base = slug;
        for (let n = 2; list.some((p) => p.slug === slug); n++) slug = base + '-' + n;
        product.slug = slug;
        await writeProducts([...list, product]);
      } catch (e) {
        await Promise.all(created.map(removeImage));
        throw e;
      }
      return product;
    });
    return NextResponse.json(productView(out), { status: 201 });
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : 'Failed to save' }, { status: 400 });
  }
}
