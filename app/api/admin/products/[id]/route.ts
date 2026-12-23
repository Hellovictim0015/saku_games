import { NextResponse } from 'next/server';
import { isAdmin } from '@/lib/auth';
import { applyProductForm } from '@/lib/productForm';
import { readProducts, writeProducts, productView } from '@/lib/products';
import { readCategories, removeImage, slugify, withLock } from '@/lib/storage';

export const runtime = 'nodejs';

type Ctx = { params: Promise<{ id: string }> };
const unauthorized = () => NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
const notFound = () => NextResponse.json({ error: 'Product not found' }, { status: 404 });

export async function PUT(req: Request, { params }: Ctx) {
  if (!(await isAdmin())) return unauthorized();
  const { id } = await params;
  const form = await req.formData().catch(() => null);
  if (!form) return NextResponse.json({ error: 'Invalid form data' }, { status: 400 });
  try {
    const out = await withLock(async () => {
      const [list, cats] = await Promise.all([readProducts(), readCategories()]);
      const idx = list.findIndex((p) => p.id === id);
      if (idx < 0) return null;
      const { product, created, obsolete } = await applyProductForm(form, list[idx]);
      try {
        if (!cats.some((c) => c.id === product.categoryId)) throw new Error('Please choose a category');
        if (product.title !== list[idx].title) {
          let slug = slugify(product.title);
          const base = slug;
          for (let n = 2; list.some((p) => p.slug === slug && p.id !== id); n++) slug = base + '-' + n;
          product.slug = slug;
        }
        list[idx] = product;
        await writeProducts(list);
      } catch (e) {
        await Promise.all(created.map(removeImage));
        throw e;
      }
      await Promise.all(obsolete.map(removeImage));
      return product;
    });
    return out ? NextResponse.json(productView(out)) : notFound();
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : 'Failed to save' }, { status: 400 });
  }
}

export async function DELETE(_req: Request, { params }: Ctx) {
  if (!(await isAdmin())) return unauthorized();
  const { id } = await params;
  const ok = await withLock(async () => {
    const list = await readProducts();
    const p = list.find((x) => x.id === id);
    if (!p) return false;
    await writeProducts(list.filter((x) => x.id !== id));
    await Promise.all([...p.images, p.pdfFile].filter(Boolean).map(removeImage));
    return true;
  });
  return ok ? NextResponse.json({ ok: true }) : notFound();
}
